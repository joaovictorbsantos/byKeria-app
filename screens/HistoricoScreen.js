import React, { useState, useEffect } from "react";
import { SafeAreaView, View, ScrollView, ImageBackground, Image, Text, TouchableOpacity } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HistoricoScreen({ navigation }) {

	const defaultHistorico = [
		{ id: '0001', retirada: '29/10/2025', devolucao: '05/11/2025', valor: 'R$ 30,00' },
		{ id: '0002', retirada: '29/10/2025', devolucao: '05/11/2025', valor: 'R$ 30,00' },
		{ id: '0003', retirada: '29/10/2025', devolucao: '05/11/2025', valor: 'R$ 30,00' },
		{ id: '0004', retirada: '15/11/2025', devolucao: '20/11/2025', valor: 'R$ 25,00' },
		{ id: '0005', retirada: '22/11/2025', devolucao: '28/11/2025', valor: 'R$ 30,00' },
	];

	const [historico, setHistorico] = useState(defaultHistorico);

	
	useEffect(() => {
		if (!historico || historico.length === 0) return;
		const seen = new Map();
		const dupes = [];
		historico.forEach(h => {
			const k = h && h.id ? String(h.id) : '';
			if (seen.has(k)) dupes.push(k);
			seen.set(k, true);
		});
		if (dupes.length) console.warn('Duplicate historico ids:', dupes);
	}, [historico]);

	useEffect(() => {
		const load = async () => {
			try {
				const usuarioRaw = await AsyncStorage.getItem('usuario');
				const usuarioObj = usuarioRaw ? JSON.parse(usuarioRaw) : null;
				const userEmail = usuarioObj ? usuarioObj.email : null;
				const key = userEmail ? `historico_${userEmail}` : 'historico';
				const raw = await AsyncStorage.getItem(key);
				if (raw) {
					const parsed = JSON.parse(raw);
					if (Array.isArray(parsed) && parsed.length > 0) setHistorico(parsed);
				}
			} catch (err) {
				console.log('Erro ao ler histórico', err);
			}
		};
		load();
		const unsub = navigation.addListener('focus', load);
		return () => unsub();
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
					paddingBottom: 33,
					shadowColor: "#00000040",
					shadowOpacity: 0.3,
					shadowOffset: {
						width: 0,
						height: 4
					},
					shadowRadius: 4,
					elevation: 4,
				}}>
				<View>
					<ImageBackground 
						source={{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/q7q3d4ax_expires_30_days.png"}} 
						resizeMode = {'stretch'}
						style={{
							alignItems: "center",
							paddingBottom: 8,
						}}
						>
						<View 
							style={{
								alignItems: "flex-end",
								backgroundColor: "#F1EB41",
								paddingVertical: 2,
								paddingRight: 25,
								marginBottom: 61,
							}}>
							<TouchableOpacity onPress={() => navigation.navigate('Home')}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/t9rw9r7m_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={{
										width: 70,
										height: 21,
									}}
								/>
							</TouchableOpacity>
						</View>
						<Text 
							style={{
								color: "#000000",
								fontSize: 24,
								fontWeight: "bold",
								marginBottom: 24,
							}}>
							{"Histórico"}
						</Text>
					</ImageBackground>

					{/* Lista de histórico */}
					<View style={{ marginTop: 16, paddingHorizontal: 18 }}>
						{historico.map((item, idx) => {
							const bike = item.bikeName || item.bike || 'Bicicleta desconhecida';
							const posto = item.postoNome || item.posto || 'Posto desconhecido';
							const retirada = item.retirada || (item.start ? formatDate(new Date(item.start)) : '-');
							return (
								<View key={`hist-${item.id || idx}`} style={{ backgroundColor: '#FFF', paddingBottom: 10, marginBottom: 12, borderRadius: 8, borderWidth: 1, borderColor: '#EFEFEF' }}>
									<View style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
										<Text style={{ color: '#49454F', fontSize: 12 }}>{`ID: ${item.id || idx}`}</Text>
										<Text style={{ color: '#0A0A0A', fontSize: 16, fontWeight: '700', marginTop: 6 }}>{bike}</Text>
										<Text style={{ color: '#666', fontSize: 14, marginTop: 4 }}>{posto}</Text>
										<View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
											<Text style={{ color: '#49454F', fontSize: 14 }}>{`Retirada: ${retirada}`}</Text>
											<Text style={{ color: '#49454F', fontSize: 14 }}>{`Devolução: ${item.devolucao || '-'}`}</Text>
										</View>
									</View>
								</View>
							);
						})}
					</View>

				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
