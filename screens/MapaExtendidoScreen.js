import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

export default function MapaExtendidoScreen({ navigation }) {
  const [region, setRegion] = useState(null);
  const [loading, setLoading] = useState(true);

  
  const postos = [
    {
      id: "P0000001",
      nome: "Praça da Estação",
      latitude: -4.9674,
      longitude: -39.0158,
      bikeDisponivel: 4,
      capacidadeTotal: 8,
    },
    {
      id: "P0000002",
      nome: "Centro de Quixadá",
      latitude: -4.9684,
      longitude: -39.0168,
      bikeDisponivel: 6,
      capacidadeTotal: 8,
    },
    {
      id: "P0000003",
      nome: "Parque do Povo",
      latitude: -4.9664,
      longitude: -39.0148,
      bikeDisponivel: 2,
      capacidadeTotal: 10,
    },
    {
      id: "P0000004",
      nome: "Shopping Center",
      latitude: -4.9694,
      longitude: -39.0178,
      bikeDisponivel: 8,
      capacidadeTotal: 8,
    },
  ];

  
  const fallback = {
    latitude: -4.9674,
    longitude: -39.0158,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  };

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setRegion(fallback);
          setLoading(false);
          return;
        }
        const loc = await Location.getCurrentPositionAsync({});
        setRegion({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        });
      } catch (err) {
        setRegion(fallback);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Carregando mapa...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <MapView style={styles.map} initialRegion={region} region={region} showsUserLocation>
      {/* Marcador da localização do usuário */}
      <Marker 
        coordinate={{ latitude: region.latitude, longitude: region.longitude }} 
        title="Sua Localização"
        pinColor="#3498DB"
      />

      {/* Marcadores dos postos */}
      {postos.map((posto, idx) => (
        <Marker
          key={`posto-marker-${posto && posto.id ? String(posto.id) : String(idx)}`}
          coordinate={{
            latitude: posto.latitude,
            longitude: posto.longitude,
          }}
          title={posto.nome}
          description={`${posto.bikeDisponivel}/${posto.capacidadeTotal} bikes disponíveis`}
          pinColor="#F1F130"
        />
      ))}
      </MapView>

      <TouchableOpacity
        accessibilityLabel="Voltar"
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backIcon}>‹</Text>
      </TouchableOpacity>
      
    </View>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  backBtn: {
    position: 'absolute',
    top: 40,
    left: 12,
    width: 44,
    height: 44,
    backgroundColor: '#F1F130',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 22,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  backIcon: {
    fontSize: 22,
    color: '#0A0A0A',
    fontWeight: '700',
  },
});