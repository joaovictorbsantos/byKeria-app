import React, { useState, useEffect } from "react";
import { SafeAreaView, View, ImageBackground, Image, TouchableOpacity, Text, FlatList, StyleSheet, Modal } from "react-native";
import BikeCard from "../components/BikeCard";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function PopupPostoScreen({ navigation, route }) {
    const posto = route?.params?.posto || { id: 'unknown', nome: 'Posto' };

    const [bikes, setBikes] = useState([
        { id: "B0000001", nome: "Bike 1" },
        { id: "B0000002", nome: "Bike 2" },
        { id: "B0000003", nome: "Bike 3" },
        { id: "B0000004", nome: "Bike 4" },
    ]);


    
    useEffect(() => {
        if (!bikes || bikes.length === 0) return;
        const seen = new Map();
        const dupes = [];
        bikes.forEach(b => {
            const k = b && b.id ? String(b.id) : '';
            if (seen.has(k)) dupes.push(k);
            seen.set(k, true);
        });
        if (dupes.length) console.warn('Duplicate bike ids in posto', posto.id, dupes);
    }, [bikes]);

    const [showPayment, setShowPayment] = useState(false);
    const [selectedBike, setSelectedBike] = useState(null);
    const [cards, setCards] = useState([]);
    const [selectedCardId, setSelectedCardId] = useState(null);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [pickupCode, setPickupCode] = useState(null);
    const [currentUserEmail, setCurrentUserEmail] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                const usuarioRaw = await AsyncStorage.getItem('usuario');
                const usuarioObj = usuarioRaw ? JSON.parse(usuarioRaw) : null;
                const userEmail = usuarioObj ? usuarioObj.email : null;
                setCurrentUserEmail(userEmail);

                const cardsKey = userEmail ? `cartoes_${userEmail}` : 'cartoes';
                const raw = await AsyncStorage.getItem(cardsKey);
                if (raw) setCards(JSON.parse(raw));

                const rawPostos = await AsyncStorage.getItem('postos');
                if (rawPostos) {
                    const postos = JSON.parse(rawPostos);
                    const storedPosto = postos.find(p => String(p.id) === String(posto.id));
                    if (storedPosto && storedPosto.bikes) {
                        setBikes(storedPosto.bikes);
                    }
                }
            } catch (err) {
                console.log('Erro ao carregar dados', err);
            }
        };
        loadData();
    }, []);

    const handleRent = (bike) => {
        (async () => {
            setSelectedBike(bike);
            try {
                const usuarioRaw = await AsyncStorage.getItem('usuario');
                const usuarioObj = usuarioRaw ? JSON.parse(usuarioRaw) : null;
                const userEmail = usuarioObj ? usuarioObj.email : null;
                const cardsKey = userEmail ? `cartoes_${userEmail}` : 'cartoes';
                const raw = await AsyncStorage.getItem(cardsKey);
                const lista = raw ? JSON.parse(raw) : [];
                setCards(lista);
                if (!lista || lista.length === 0) {
                    navigation.navigate('AdicionarCartao');
                    return;
                }
                setShowPayment(true);
            } catch (err) {
                console.log('Erro ao carregar cartões antes do aluguel', err);
                navigation.navigate('AdicionarCartao');
            }
        })();
    };

    const confirmPayment = async (card) => {
        try {
            const usuarioRaw = await AsyncStorage.getItem('usuario');
            const usuarioObj = usuarioRaw ? JSON.parse(usuarioRaw) : null;
            const rental = {
                id: Date.now().toString(),
                bikeId: selectedBike.id,
                bikeName: selectedBike.nome,
                postoId: posto.id,
                postoNome: posto.nome || posto.nome,
                start: Date.now(),
                cardMask: card.numero,
                userEmail: usuarioObj ? usuarioObj.email : null,
            };

            const rentalsKey = usuarioObj && usuarioObj.email ? `alugueisAtivos_${usuarioObj.email}` : 'alugueisAtivos';
            const rawActive = await AsyncStorage.getItem(rentalsKey);
            const active = rawActive ? JSON.parse(rawActive) : [];
            active.push(rental);
            await AsyncStorage.setItem(rentalsKey, JSON.stringify(active));

            const histKey = usuarioObj && usuarioObj.email ? `historico_${usuarioObj.email}` : 'historico';
            const rawHist = await AsyncStorage.getItem(histKey);
            const hist = rawHist ? JSON.parse(rawHist) : [];
            hist.unshift({
                id: rental.id,
                bikeName: rental.bikeName || null,
                postoNome: rental.postoNome || null,
                retirada: formatDate(new Date(rental.start)),
                devolucao: '-',
                valor: 'R$ 0,00',
                km: 0,
                start: rental.start,
            });
            await AsyncStorage.setItem(histKey, JSON.stringify(hist));

            
            setBikes((prev) => prev.filter((b) => b.id !== selectedBike.id));

            
            try {
                const rawPostos = await AsyncStorage.getItem('postos');
                if (rawPostos) {
                    const postos = JSON.parse(rawPostos);
                    const updated = postos.map(p => {
                        if (String(p.id) === String(posto.id)) {
                            return { ...p, bikes: (p.bikes || []).filter(b => String(b.id) !== String(selectedBike.id)) };
                        }
                        return p;
                    });
                    await AsyncStorage.setItem('postos', JSON.stringify(updated));
                }
            } catch (err) {
                console.log('Erro ao atualizar postos', err);
            }

            
            const code = Math.random().toString(36).slice(2, 8).toUpperCase();
            setPickupCode(code);
            setShowPayment(false);
            setShowSuccessModal(true);
        } catch (err) {
            console.log('Erro ao confirmar pagamento', err);
            alert('Erro ao processar aluguel');
        }
    };

    const closeSuccessAndBack = () => {
        setShowSuccessModal(false);
        setSelectedBike(null);
        setSelectedCardId(null);
        navigation.goBack();
    };

    const formatDate = (d) => {
        const day = String(d.getDate()).padStart(2,'0');
        const month = String(d.getMonth()+1).padStart(2,'0');
        const year = d.getFullYear();
        return `${day}/${month}/${year}`;
    };

    return (
        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: '#00000080' }}>
            <TouchableOpacity activeOpacity={1} onPress={() => navigation.goBack()} style={{ flex: 1 }} />
            <SafeAreaView style={{ height: '70%', backgroundColor: "#FFFFFF", borderTopLeftRadius: 25, borderTopRightRadius: 25 }}>
                <FlatList
                    data={bikes}
                    horizontal={false}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <BikeCard bike={item} onRent={handleRent} />
                    )}
                    keyExtractor={(item, index) => item && item.id ? `bike-${String(item.id)}` : `bike-${String(index)}`}
                    contentContainerStyle={{ paddingHorizontal: 5, alignItems: 'center' }}
                    scrollEnabled={true}
                    ListHeaderComponent={() => (
                        <View style={{ alignItems: "center", paddingHorizontal: 20, paddingTop: 20 }}>
                            <View style={{ width: 50, height: 5, backgroundColor: "#E0E0E0", borderRadius: 3, marginBottom: 20 }} />
                            <Text style={{ color: "#000000", fontSize: 20, fontWeight: "bold", marginBottom: 22 }}>{`${posto.id} - ${posto.nome}`}</Text>
                            <Text style={{ color: "#000000", fontSize: 16, textAlign: "center", marginBottom: 17 }}>{`${bikes.length} bikes disponíveis`}</Text>
                            <Text style={{ color: "#666666", fontSize: 14, textAlign: "center", marginBottom: 25 }}>{"Há vagas para devolver bike"}</Text>
                        </View>
                    )}
                />

                {/* Payment selection modal */}
                <Modal visible={showPayment} animationType="slide" transparent>
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#00000066' }}>
                        <View style={{ width: '90%', backgroundColor: '#fff', borderRadius: 12, padding: 16 }}>
                            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 12 }}>Confirmar pagamento</Text>
                            <Text style={{ marginBottom: 8 }}>Escolha um cartão:</Text>
                            {cards.map((c, idx) => {
                                const selected = selectedCardId === c.id;
                                return (
                                    <TouchableOpacity
                                        key={c && c.id ? `card-${String(c.id)}` : `card-${String(idx)}`}
                                        onPress={() => setSelectedCardId(c.id)}
                                        style={{
                                            paddingVertical: 12,
                                            borderBottomWidth: 1,
                                            borderBottomColor: '#eee',
                                            backgroundColor: selected ? '#FFF9D6' : '#fff',
                                        }}
                                    >
                                        <Text style={{ fontSize: 16 }}>{c.numero} - {c.titular}</Text>
                                    </TouchableOpacity>
                                );
                            })}

                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
                                <TouchableOpacity onPress={() => { setShowPayment(false); setSelectedCardId(null); }} style={{ flex: 1, paddingVertical: 12, alignItems: 'center', marginRight: 8, backgroundColor: '#eee', borderRadius: 8 }}>
                                    <Text style={{ color: '#333' }}>Cancelar</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => {
                                        const card = cards.find(x => x.id === selectedCardId);
                                        if (card) confirmPayment(card);
                                    }}
                                    disabled={!selectedCardId}
                                    style={{ flex: 1, paddingVertical: 12, alignItems: 'center', marginLeft: 8, backgroundColor: selectedCardId ? '#F1F130' : '#F1F13066', borderRadius: 8 }}
                                >
                                    <Text style={{ color: '#0A0A0A', fontWeight: '600' }}>Confirmar</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>

                {/* Success modal after rental confirmation */}
                <Modal visible={showSuccessModal} animationType="fade" transparent>
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#00000066' }}>
                        <View style={{ width: '90%', backgroundColor: '#fff', borderRadius: 12, padding: 16, alignItems: 'center' }}>
                            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 12 }}>Bicicleta alugada!</Text>
                            <Text style={{ fontSize: 15, textAlign: 'center', marginBottom: 12 }}>Use este código para retirar a sua bike. Bom passeio!</Text>
                            <View style={{ backgroundColor: '#F1F130', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, marginBottom: 16 }}>
                                <Text style={{ fontSize: 20, fontWeight: '700' }}>{pickupCode}</Text>
                            </View>
                            <TouchableOpacity onPress={closeSuccessAndBack} style={{ paddingVertical: 10, paddingHorizontal: 20, backgroundColor: '#0A0A0A', borderRadius: 8 }}>
                                <Text style={{ color: '#fff', fontWeight: '700' }}>Fechar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>
        </View>
    );
}


