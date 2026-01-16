import AsyncStorage from '@react-native-async-storage/async-storage';

function pad(num, size = 7) {
  return String(num).padStart(size, '0');
}

function extractNumber(s) {
  if (!s) return null;
  const m = String(s).match(/(\d+)/);
  return m ? parseInt(m[1], 10) : null;
}

export async function migrateIds() {
  try {
    const rawPostos = await AsyncStorage.getItem('postos');
    if (!rawPostos) return;
    const postos = JSON.parse(rawPostos);
    if (!Array.isArray(postos) || postos.length === 0) return;

    const postoIdMap = {};
    const bikeIdMap = {};

    // first pass: assign new posto ids
    let postoCounter = 1;
    postos.forEach((p) => {
      const n = extractNumber(p.id);
      const keyNum = n !== null ? n : postoCounter++;
      const newId = `P${pad(keyNum)}`;
      postoIdMap[String(p.id)] = newId;
    });

    // second pass: assign new bike ids (global counter to ensure uniqueness)
    let bikeCounter = 1;
    postos.forEach((p) => {
      const oldPostoId = String(p.id);
      const bikes = Array.isArray(p.bikes) ? p.bikes : [];
      bikes.forEach((b) => {
        const n = extractNumber(b.id);
        const keyNum = n !== null ? n : bikeCounter++;
        const newBikeId = `B${pad(keyNum)}`;
        bikeIdMap[String(b.id)] = newBikeId;
      });
    });

    // apply mappings to postos and bikes
    const updatedPostos = postos.map((p) => {
      const newPostoId = postoIdMap[String(p.id)] || String(p.id);
      const bikes = Array.isArray(p.bikes) ? p.bikes.map((b) => ({ ...b, id: bikeIdMap[String(b.id)] || String(b.id) })) : [];
      return { ...p, id: newPostoId, bikes };
    });

    await AsyncStorage.setItem('postos', JSON.stringify(updatedPostos));
    console.log('migrateIds: updated postos saved');

    // update active rentals per user
    const allKeys = await AsyncStorage.getAllKeys();
    const rentalKeys = allKeys.filter(k => k && k.startsWith('alugueisAtivos_'));
    for (const rk of rentalKeys) {
      try {
        const raw = await AsyncStorage.getItem(rk);
        if (!raw) continue;
        const arr = JSON.parse(raw);
        if (!Array.isArray(arr)) continue;
        const updated = arr.map(r => {
          const newR = { ...r };
          if (r.postoId && postoIdMap[String(r.postoId)]) newR.postoId = postoIdMap[String(r.postoId)];
          if (r.bikeId && bikeIdMap[String(r.bikeId)]) newR.bikeId = bikeIdMap[String(r.bikeId)];
          return newR;
        });
        await AsyncStorage.setItem(rk, JSON.stringify(updated));
        console.log(`migrateIds: updated rentals in ${rk}`);
      } catch (e) {
        console.log('migrateIds: error updating rentals key', rk, e);
      }
    }

    // update historico per user if it references bikeId/postoId
    const histKeys = allKeys.filter(k => k && k.startsWith('historico_'));
    for (const hk of histKeys) {
      try {
        const raw = await AsyncStorage.getItem(hk);
        if (!raw) continue;
        const arr = JSON.parse(raw);
        if (!Array.isArray(arr)) continue;
        const updated = arr.map(h => {
          const newH = { ...h };
          if (h.postoId && postoIdMap[String(h.postoId)]) newH.postoId = postoIdMap[String(h.postoId)];
          if (h.bikeId && bikeIdMap[String(h.bikeId)]) newH.bikeId = bikeIdMap[String(h.bikeId)];
          return newH;
        });
        await AsyncStorage.setItem(hk, JSON.stringify(updated));
        console.log(`migrateIds: updated historico in ${hk}`);
      } catch (e) {
        console.log('migrateIds: error updating historico key', hk, e);
      }
    }

    console.log('migrateIds: migration completed');
  } catch (err) {
    console.log('migrateIds: unexpected error', err);
  }
}

export default migrateIds;
