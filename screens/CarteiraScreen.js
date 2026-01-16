import React, { useState, useEffect } from "react";
import {
	SafeAreaView,
	View,
	ScrollView,
	Text,
	TouchableOpacity,
	StyleSheet,
	Alert,
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CarteiraScreen({ navigation }) {
	const [cartoes, setCartoes] = useState([
		{
			id: 1,
			numero: "•••• •••• •••• 1234",
			titular: "João Victor",
			validade: "12/28",
			bandeira: "Mastercard",
		},
	]);

	useEffect(() => {
		const load = async () => {
			try {
				const usuarioRaw = await AsyncStorage.getItem('usuario');
				const usuarioObj = usuarioRaw ? JSON.parse(usuarioRaw) : null;
				const userEmail = usuarioObj ? usuarioObj.email : null;
				const key = userEmail ? `cartoes_${userEmail}` : 'cartoes';
				const raw = await AsyncStorage.getItem(key);
				if (raw) setCartoes(JSON.parse(raw));
			} catch (err) {
				console.log('Erro ao carregar cartões', err);
			}
		};
		load();
		const focusUnsub = navigation.addListener('focus', load);
		return () => focusUnsub();
	}, []);

	
	useEffect(() => {
		if (!cartoes || cartoes.length === 0) return;
		const seen = new Map();
		const dupes = [];
		cartoes.forEach(c => {
			const k = c && c.id ? String(c.id) : '';
			if (seen.has(k)) dupes.push(k);
			seen.set(k, true);
		});
		if (dupes.length) console.warn('Duplicate cartoes ids:', dupes);
	}, [cartoes]);

	const handleAdicionarCartao = () => {
		navigation.navigate('AdicionarCartao');
	};

	const handleRemoverCartao = (id) => {
		Alert.alert("Remover Cartão", "Tem certeza que deseja remover?", [
			{ text: "Cancelar", style: "cancel" },
			{
				text: "Remover",
				style: "destructive",
				onPress: () => {
					(async () => {
						try {
							const usuarioRaw = await AsyncStorage.getItem('usuario');
							const usuarioObj = usuarioRaw ? JSON.parse(usuarioRaw) : null;
							const userEmail = usuarioObj ? usuarioObj.email : null;
							const key = userEmail ? `cartoes_${userEmail}` : 'cartoes';
							const raw = await AsyncStorage.getItem(key);
							const lista = raw ? JSON.parse(raw) : [];
							const remaining = lista.filter(c => String(c.id) !== String(id));
							await AsyncStorage.setItem(key, JSON.stringify(remaining));
							setCartoes(remaining);
						} catch (err) {
							console.log(err);
						}
					})();
				},
			},
		]);
	};

	return (
		<SafeAreaView style={styles.container}>
			<ScrollView contentContainerStyle={styles.scrollContent}>
				{/* Header */}
				<View style={styles.header}>
					<TouchableOpacity onPress={() => navigation.goBack()}>
						<Text style={styles.voltarBtn}>← Voltar</Text>
					</TouchableOpacity>
					<Text style={styles.titulo}>💳 Minha Carteira</Text>
					<Text style={styles.subtitulo}>Gerencie seus cartões de forma segura</Text>
				</View>

				{/* Meus Cartões */}
				<View style={styles.secao}>
					<Text style={styles.titulSecao}>Meus Cartões</Text>

						{cartoes.length > 0 ? (
							cartoes.map((cartao, idx) => (
								<View key={`cartao-${cartao && cartao.id ? String(cartao.id) : String(idx)}`} style={styles.cartaoContainer}>
								<LinearGradientCustom colors={["#F1F130", "#FFE81F"]}>
									<View style={styles.cartaoTopo}>
										<Text style={styles.bandeira}>{cartao.bandeira}</Text>
										<Text style={styles.chipCartao}>💛</Text>
									</View>

									<Text style={styles.numeroCartao}>{cartao.numero}</Text>

									<View style={styles.cartaoRodape}>
										<View>
											<Text style={styles.labelCartao}>Titular</Text>
											<Text style={styles.valorCartao}>{cartao.titular}</Text>
										</View>
										<View>
											<Text style={styles.labelCartao}>Válido até</Text>
											<Text style={styles.valorCartao}>{cartao.validade}</Text>
										</View>
									</View>
								</LinearGradientCustom>

								<TouchableOpacity
									style={styles.btnRemover}
									onPress={() => handleRemoverCartao(cartao.id)}
								>
									<Text style={styles.textoBtnRemover}>Remover</Text>
								</TouchableOpacity>
							</View>
						))
					) : (
						<View style={styles.cartaoVazio}>
							<Text style={styles.textVazio}>Nenhum cartão cadastrado 😢</Text>
						</View>
					)}
				</View>

				{/* Adicionar Cartão */}
				<TouchableOpacity
					style={styles.botaoAdicionar}
					onPress={handleAdicionarCartao}
				>
					<Text style={styles.textoBotaoAdicionar}>+ Adicionar Novo Cartão</Text>
				</TouchableOpacity>

				{/* Dicas de Segurança */}
				<View style={styles.secaoSeguranca}>
					<Text style={styles.titulSecao}>🔒 Sua Segurança</Text>
					<View style={styles.dicaCard}>
						<Text style={styles.dicaTexto}>
							✓ Seus cartões são criptografados e armazenados com segurança
						</Text>
					</View>
					<View style={styles.dicaCard}>
						<Text style={styles.dicaTexto}>
							✓ Nunca compartilhamos seus dados de pagamento
						</Text>
					</View>
					<View style={styles.dicaCard}>
						<Text style={styles.dicaTexto}>
							✓ Você pode remover cartões a qualquer momento
						</Text>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}


function LinearGradientCustom({ colors, children }) {
	return (
		<View style={{ backgroundColor: colors[0] }}>
			{children}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#FFFFFF",
	},
	scrollContent: {
		paddingHorizontal: 16,
		paddingBottom: 40,
	},
	header: {
		paddingVertical: 16,
		paddingBottom: 24,
	},
	voltarBtn: {
		fontSize: 16,
		color: "#F1F130",
		fontWeight: "600",
		marginBottom: 12,
	},
	titulo: {
		fontSize: 32,
		fontWeight: "bold",
		color: "#0A0A0A",
		marginBottom: 4,
	},
	subtitulo: {
		fontSize: 14,
		color: "#666",
	},
	secao: {
		marginBottom: 24,
	},
	titulSecao: {
		fontSize: 16,
		fontWeight: "600",
		color: "#0A0A0A",
		marginBottom: 12,
	},
	cartaoContainer: {
		marginBottom: 16,
	},
	cartaoTopo: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingTop: 16,
		paddingHorizontal: 16,
	},
	bandeira: {
		fontSize: 14,
		fontWeight: "bold",
		color: "#0A0A0A",
	},
	chipCartao: {
		fontSize: 24,
	},
	numeroCartao: {
		fontSize: 24,
		fontWeight: "bold",
		color: "#0A0A0A",
		paddingHorizontal: 16,
		paddingVertical: 20,
		letterSpacing: 2,
	},
	cartaoRodape: {
		flexDirection: "row",
		justifyContent: "space-between",
		paddingHorizontal: 16,
		paddingBottom: 16,
	},
	labelCartao: {
		fontSize: 10,
		color: "#0A0A0A",
		fontWeight: "500",
		opacity: 0.7,
	},
	valorCartao: {
		fontSize: 14,
		fontWeight: "bold",
		color: "#0A0A0A",
		marginTop: 4,
	},
	btnRemover: {
		marginTop: 8,
		paddingVertical: 10,
		alignItems: "center",
		backgroundColor: "#FFE5E5",
		borderRadius: 8,
		borderWidth: 1,
		borderColor: "#FFB3B3",
	},
	textoBtnRemover: {
		color: "#E74C3C",
		fontWeight: "600",
		fontSize: 14,
	},
	cartaoVazio: {
		backgroundColor: "#F5F5F5",
		borderRadius: 12,
		paddingVertical: 32,
		alignItems: "center",
		marginBottom: 16,
	},
	textVazio: {
		fontSize: 16,
		color: "#999",
		fontWeight: "500",
	},
	botaoAdicionar: {
		backgroundColor: "#F1F130",
		borderRadius: 12,
		paddingVertical: 14,
		alignItems: "center",
		marginBottom: 24,
		borderWidth: 2,
		borderColor: "#0A0A0A",
	},
	textoBotaoAdicionar: {
		fontSize: 16,
		fontWeight: "bold",
		color: "#0A0A0A",
	},
	secaoSeguranca: {
		marginTop: 8,
	},
	dicaCard: {
		backgroundColor: "#E8F5E9",
		borderRadius: 10,
		paddingVertical: 12,
		paddingHorizontal: 14,
		marginBottom: 10,
		borderLeftWidth: 4,
		borderLeftColor: "#4CAF50",
	},
	dicaTexto: {
		fontSize: 13,
		color: "#2E7D32",
		fontWeight: "500",
		lineHeight: 18,
	},
});
