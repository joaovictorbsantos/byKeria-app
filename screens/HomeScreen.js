import React, { useEffect, useState } from "react";
import { SafeAreaView, View, ScrollView, Image, Text, ImageBackground, TouchableOpacity, ActivityIndicator, Modal, FlatList } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import AsyncStorage from '@react-native-async-storage/async-storage';
import PostoCard from "../components/PostoCard";
import { useAccessibility } from '../contexts/AccessibilityContext';

export default function HomeScreen({ navigation, route }) {
	const { highContrast } = useAccessibility();
	const [region, setRegion] = useState(null);
	const [loading, setLoading] = useState(true);
	const [usuarioNome, setUsuarioNome] = useState("Usuário");
	const [postos, setPostos] = useState([]);
	const [alugueisAtivos, setAlugueisAtivos] = useState([]);
	const [showReturnModal, setShowReturnModal] = useState(false);
	const [selectedRental, setSelectedRental] = useState(null);

	//  exemplo - será substituído por chamada à API/backend
	const defaultPostos = [
		{
			id: "0000001",
			nome: "Praça da Estação",
			foto: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/fdnetbi0_expires_30_days.png",
			capacidadeTotal: 8,
			bikes: [
				{ id: '1-001', nome: 'Bike A' },
				{ id: '1-002', nome: 'Bike B' },
				{ id: '1-003', nome: 'Bike C' },
				{ id: '1-004', nome: 'Bike D' },
			],
		},
		{
			id: "0000002",
			nome: "Centro de Quixadá",
			foto: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/im4we9y6_expires_30_days.png",
			capacidadeTotal: 8,
			bikes: [
				{ id: '2-001', nome: 'Bike A' },
				{ id: '2-002', nome: 'Bike B' },
				{ id: '2-003', nome: 'Bike C' },
				{ id: '2-004', nome: 'Bike D' },
				{ id: '2-005', nome: 'Bike E' },
				{ id: '2-006', nome: 'Bike F' },
			],
		},
		{
			id: "0000003",
			nome: "Parque do Povo",
			foto: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/fdnetbi0_expires_30_days.png",
			capacidadeTotal: 10,
			bikes: [
				{ id: '3-001', nome: 'Bike A' },
				{ id: '3-002', nome: 'Bike B' },
			],
		},
		{
			id: "0000004",
			nome: "Shopping Center",
			foto: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/im4we9y6_expires_30_days.png",
			capacidadeTotal: 8,
			bikes: [
				{ id: '4-001', nome: 'Bike A' },
				{ id: '4-002', nome: 'Bike B' },
				{ id: '4-003', nome: 'Bike C' },
				{ id: '4-004', nome: 'Bike D' },
				{ id: '4-005', nome: 'Bike E' },
				{ id: '4-006', nome: 'Bike F' },
				{ id: '4-007', nome: 'Bike G' },
				{ id: '4-008', nome: 'Bike H' },
			],
		},
	];

	const [postoOptions, setPostoOptions] = useState([]);
	const [chosenPostoId, setChosenPostoId] = useState(null);
	useEffect(() => {
		let mounted = true;

		const loadAtivos = async () => {
			try {
				const usuarioRaw = await AsyncStorage.getItem('usuario');
				const usuarioObj = usuarioRaw ? JSON.parse(usuarioRaw) : null;
				const userEmail = usuarioObj ? usuarioObj.email : null;
				const rentalsKey = userEmail ? `alugueisAtivos_${userEmail}` : 'alugueisAtivos';
				const raw = await AsyncStorage.getItem(rentalsKey);
				if (raw && mounted) {
					setAlugueisAtivos(JSON.parse(raw));
				} else if (mounted) {
					setAlugueisAtivos([]);
				}
			} catch (err) {
				console.log('Erro ao carregar alugueis ativos', err);
			}
		};

		const loadPostos = async () => {
			try {
				const raw = await AsyncStorage.getItem('postos');
				if (raw && mounted) {
					setPostos(JSON.parse(raw));
				} else if (mounted) {
					await AsyncStorage.setItem('postos', JSON.stringify(defaultPostos));
					setPostos(defaultPostos);
				}
			} catch (err) {
				console.log('Erro ao carregar postos no foco', err);
				if (mounted) setPostos(defaultPostos);
			}
		};

		
		loadAtivos();
		loadPostos();

		
		const focus = navigation.addListener('focus', async () => {
			await loadAtivos();
			await loadPostos();
		});

		return () => { mounted = false; focus(); };
	}, []);

	
	useEffect(() => {
		const findDupes = (arr, getKey) => {
			const seen = new Map();
			const dupes = [];
			arr.forEach((it) => {
				const k = getKey(it);
				if (seen.has(k)) dupes.push(k);
				seen.set(k, true);
			});
			return dupes;
		};
		if (postos && postos.length > 0) {
			const d = findDupes(postos, p => (p && p.id) ? String(p.id) : '');
			if (d.length) console.warn('Duplicate posto ids:', d);
		}
		if (alugueisAtivos && alugueisAtivos.length > 0) {
			const d = findDupes(alugueisAtivos, a => (a && a.id) ? String(a.id) : '');
			if (d.length) console.warn('Duplicate alugueisAtivos ids for user:', d);
		}
	}, [postos, alugueisAtivos]);

	const openReturnModal = async (rental) => {
		setSelectedRental(rental);
		try {
			const raw = await AsyncStorage.getItem('postos');
			const all = raw ? JSON.parse(raw) : [];
			
			const options = all.filter(p => (p.capacidadeTotal || 0) > ((p.bikes || []).length));
			setPostoOptions(options);
			setChosenPostoId(options.length > 0 ? String(options[0].id) : null);
			setShowReturnModal(true);
		} catch (err) {
			console.log('Erro ao carregar postos para devolução', err);
			alert('Erro ao carregar postos');
		}
	};

	const confirmReturn = async () => {
		if (!selectedRental || !chosenPostoId) return;
		try {
			
			const rawPostos = await AsyncStorage.getItem('postos');
			const postosArr = rawPostos ? JSON.parse(rawPostos) : [];
			const updatedPostos = postosArr.map(p => {
				if (String(p.id) === String(chosenPostoId)) {
					const bikes = p.bikes ? [...p.bikes] : [];
					let bikeToAdd = { id: selectedRental.bikeId, nome: selectedRental.bikeName };
					if (bikes.some(b => String(b.id) === String(bikeToAdd.id))) {
						bikeToAdd.id = `${bikeToAdd.id}-${Date.now()}`;
					}
					bikes.push(bikeToAdd);
					return { ...p, bikes };
				}
				return p;
			});
			await AsyncStorage.setItem('postos', JSON.stringify(updatedPostos));

			const usuarioRaw = await AsyncStorage.getItem('usuario');
			const usuarioObj = usuarioRaw ? JSON.parse(usuarioRaw) : null;
			const userEmail = usuarioObj ? usuarioObj.email : null;
			const rentalsKey = userEmail ? `alugueisAtivos_${userEmail}` : 'alugueisAtivos';
			const rawAtivos = await AsyncStorage.getItem(rentalsKey);
			const ativos = rawAtivos ? JSON.parse(rawAtivos) : [];
			const remaining = ativos.filter(a => String(a.id) !== String(selectedRental.id));
			await AsyncStorage.setItem(rentalsKey, JSON.stringify(remaining));
			setAlugueisAtivos(remaining);

			
			const histKey = userEmail ? `historico_${userEmail}` : 'historico';
			const rawHist = await AsyncStorage.getItem(histKey);
			const hist = rawHist ? JSON.parse(rawHist) : [];
			const idx = hist.findIndex(h => String(h.id) === String(selectedRental.id));
			if (idx !== -1) {
				hist[idx].devolucao = (new Date()).toLocaleString();
				await AsyncStorage.setItem(histKey, JSON.stringify(hist));
			}

			
			setPostos(updatedPostos);

			setShowReturnModal(false);
			setSelectedRental(null);
			setChosenPostoId(null);
			alert('Bike devolvida com sucesso');
		} catch (err) {
			console.log('Erro ao confirmar devolução', err);
			alert('Erro ao processar devolução');
		}
	};

	

	const elapsed = (start) => {
		const mins = Math.floor((Date.now() - start) / 60000);
		return `${mins} min`;
	};

	const fallback = {
		latitude: -4.9674,
		longitude: -39.0158,
		latitudeDelta: 0.05,
		longitudeDelta: 0.05,
	};

	
	const loadUserName = async () => {
		try {
			
			if (route?.params?.usuarioNome) {
				setUsuarioNome(route.params.usuarioNome);
				await AsyncStorage.setItem('usuarioNome', route.params.usuarioNome);
				return;
			}
			
			
			const nomeArmazenado = await AsyncStorage.getItem('usuarioNome');
			if (nomeArmazenado) {
				setUsuarioNome(nomeArmazenado);
			}
		} catch (err) {
			console.log('Erro ao carregar nome do usuário:', err);
		}
	};

	
	const fetchPostos = async () => {
		try {
			// Substituir 'http://seu-backend.com/api/postos' pela URL real do seu backend
			const response = await fetch('http://seu-backend.com/api/postos');
			const data = await response.json();
			setPostos(data);
		} catch (err) {
			console.log('Erro ao buscar postos:', err);
			// Mantém os dados padrão em caso de erro
		}
	};

	useEffect(() => {
		(async () => {
			try {
				// Initializar postos from AsyncStorage if present
				try {
					const rawPostos = await AsyncStorage.getItem('postos');
					if (rawPostos) {
						setPostos(JSON.parse(rawPostos));
					} else {
						await AsyncStorage.setItem('postos', JSON.stringify(defaultPostos));
						setPostos(defaultPostos);
					}
				} catch (e) {
					console.log('Erro ao carregar postos do storage', e);
					setPostos(defaultPostos);
				}
				s
				await loadUserName();

				// Busca os postos do backend lembrar de concertar 
				// fetchPostos(); // Descomentar quando consertar o backend
				
				const { status } = await Location.requestForegroundPermissionsAsync();
				if (status !== "granted") {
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

	return (
		<SafeAreaView 
			style={{
				flex: 1,
				backgroundColor: "#FFFFFF",
			}}>
			<ScrollView  
				style={{
					flex: 1,
					backgroundColor: "#FFFEEF",
					shadowColor: "#00000040",
					shadowOpacity: 0.3,
					shadowOffset: {
					    width: 0,
					    height: 4
					},
					shadowRadius: 4,
					elevation: 4,
				}}>
				<View 
					style={{
						marginBottom: 30,
					}}>

					<View 
						style={{
							backgroundColor: "#F1F130",
							borderRadius: 20,
							paddingTop: 24,
							paddingBottom: 24,
							paddingHorizontal: 24,
							shadowColor: "#00000040",
							shadowOpacity: 0.3,
							shadowOffset: {
							    width: 0,
							    height: 4
							},
							shadowRadius: 4,
							elevation: 4,
							flexDirection: "row",
							justifyContent: "flex-start",
							alignItems: "center",
							gap: 12,
						}}>
						<TouchableOpacity onPress={() => navigation.navigate('Perfil')}>
							<View style={{
								width: 50,
								height: 50,
								borderRadius: 25,
								backgroundColor: "#F1F130",
								justifyContent: "center",
								alignItems: "center",
								borderWidth: 2,
								borderColor: "#0A0A0A",
							}}>
								<Text style={{
									fontSize: 20,
									fontWeight: "bold",
									color: "#0A0A0A",
								}}>
									{usuarioNome.charAt(0).toUpperCase()}
								</Text>
							</View>
						</TouchableOpacity>
						<Text 
							style={{
								color: "#0A0A0A",
								fontSize: 24,
								fontWeight: "bold",
							}}>
							{`Olá, ${usuarioNome}!`}
						</Text>
					</View>
				
					{/* Active rentals summary (moved below header) */}
					{alugueisAtivos.length > 0 && (
						<View style={{ marginHorizontal: 18, marginBottom: 16, marginTop: 12 }}>
							<Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>Aluguéis em andamento</Text>
							{alugueisAtivos.map((a, idx) => (
								<View key={`rental-${a && a.id ? String(a.id) : String(idx)}`} style={{ backgroundColor: '#D9D9D9', padding: 12, borderRadius: 10, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
									<View>
										<Text style={{ fontWeight: '600' }}>{a.bikeName}</Text>
										<Text style={{ color: '#666' }}>{a.postoNome} • {elapsed(a.start)}</Text>
									</View>
									<TouchableOpacity onPress={() => openReturnModal(a)} style={{ backgroundColor: '#FFF9D6', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 }}>
										<Text style={{ fontWeight: '700' }}>Devolver</Text>
									</TouchableOpacity>
								</View>
							))}
						</View>
					)}
				
					{loading || !region ? (
					<View style={{ height: 254, marginHorizontal: 18, marginTop: 15, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0', borderRadius: 20 }}>
						<ActivityIndicator size="small" />
						<Text style={{ marginTop: 8, color: '#999' }}>Carregando mapa...</Text>
					</View>
				) : (
					<View style={{ overflow: 'hidden', borderRadius: 20, marginHorizontal: 18, marginTop: 15 }}>
							<MapView 
								style={{ height: 254 }} 
								initialRegion={region} 
								region={region}
								showsUserLocation
								onPress={() => navigation.navigate('MapaExtendido')}
							>
								<Marker coordinate={{ latitude: region.latitude, longitude: region.longitude }} title="Você" />
							</MapView>
						</View>
					)}
				</View>
				<Text 
					style={{
						color: "#0A0A0A",
						fontSize: 23,
						fontWeight: "bold",
						textAlign: "center",
						marginBottom: 29,
						marginHorizontal: 16,
					}}>
					{"Dê uma olhada nos postos mais próximos de você!"}
				</Text>
			{postos.map((posto, idx) => (
				<PostoCard key={`posto-${posto && posto.id ? String(posto.id) : String(idx)}`} posto={posto} navigation={navigation} />
			))}
		</ScrollView>

		{/* Return modal */}
		<Modal visible={showReturnModal} transparent animationType="slide">
			<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#00000066' }}>
				<View style={{ width: '90%', backgroundColor: '#fff', borderRadius: 12, padding: 16 }}>
					<Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 8 }}>Escolha um posto para devolver</Text>
					{postoOptions.length === 0 ? (
						<Text style={{ color: '#666', marginBottom: 12 }}>Nenhum posto com vagas disponível no momento.</Text>
					) : (
						<FlatList
							data={postoOptions}
							keyExtractor={(item, index) => item && item.id ? String(item.id) : String(index)}
							renderItem={({ item }) => {
								const selected = String(chosenPostoId) === String(item.id);
								return (
									<TouchableOpacity onPress={() => setChosenPostoId(String(item.id))} style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee', backgroundColor: selected ? '#FFF9D6' : '#fff' }}>
										<Text style={{ fontWeight: '600' }}>{item.nome}</Text>
										<Text style={{ color: '#666' }}>{(item.bikes || []).length} / {item.capacidadeTotal} vagas ocupadas</Text>
									</TouchableOpacity>
								);
							}}
						/>
					)}
					<View style={{ flexDirection: 'row', marginTop: 12 }}>
						<TouchableOpacity onPress={() => { setShowReturnModal(false); setSelectedRental(null); setChosenPostoId(null); }} style={{ flex: 1, paddingVertical: 12, alignItems: 'center', marginRight: 8, backgroundColor: '#eee', borderRadius: 8 }}>
							<Text>Cancelar</Text>
						</TouchableOpacity>
						<TouchableOpacity onPress={confirmReturn} disabled={!chosenPostoId} style={{ flex: 1, paddingVertical: 12, alignItems: 'center', marginLeft: 8, backgroundColor: chosenPostoId ? '#F1F130' : '#F1F13066', borderRadius: 8 }}>
							<Text style={{ fontWeight: '700' }}>Confirmar devolução</Text>
						</TouchableOpacity>
					</View>
				</View>
			</View>
		</Modal>
		<TouchableOpacity
			style={{
				position: 'absolute',
				bottom: 24,
				right: 18,
				backgroundColor: highContrast ? '#000000' : '#F1F130',
				width: 64,
				height: 64,
				borderRadius: 32,
				justifyContent: 'center',
				alignItems: 'center',
				shadowColor: '#00000040',
				shadowOpacity: 0.3,
				shadowOffset: { width: 0, height: 4 },
				shadowRadius: 4,
				elevation: 6,
			}}
			onPress={() => navigation.navigate('Carteira')}
		>
			<Text style={{ fontSize: 28, color: highContrast ? '#FFFFFF' : '#0A0A0A', fontWeight: 'bold' }}>💳</Text>
		</TouchableOpacity>
	</SafeAreaView>
	);
}

