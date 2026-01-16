import React, { useState, useEffect } from "react";
import {
	SafeAreaView,
	View,
	ScrollView,
	Text,
	TouchableOpacity,
	StyleSheet,
	Image,
	Alert,
} from "react-native";


import AsyncStorage from '@react-native-async-storage/async-storage';
import { Switch } from 'react-native';
import { useAccessibility } from '../contexts/AccessibilityContext';

export default function PerfilScreen({ navigation }) {
	const [usuario, setUsuario] = useState(null);
	const [historico, setHistorico] = useState([]);
    const { highContrast, setHighContrast, screenReader, setScreenReader } = useAccessibility();

	useEffect(() => {
		const load = async () => {
			try {
				const raw = await AsyncStorage.getItem('usuario');
				if (raw) {
					setUsuario(JSON.parse(raw));
				}
				const usuarioObj = raw ? JSON.parse(raw) : null;
				const userEmail = usuarioObj ? usuarioObj.email : null;
				const histKey = userEmail ? `historico_${userEmail}` : 'historico';
				const rawHist = await AsyncStorage.getItem(histKey);
				if (rawHist) setHistorico(JSON.parse(rawHist));
			} catch (err) {
				console.log('Erro ao carregar perfil', err);
			}
		};
		load();
		const focusUnsub = navigation.addListener('focus', load);
		return () => focusUnsub();
	}, []);

	const handleLogout = () => {
		Alert.alert("Sair", "Tem certeza que deseja sair?", [
			{ text: "Cancelar", style: "cancel" },
			{
				text: "Sair",
				style: "destructive",
				onPress: async () => {
					try {
									// Preserve stored account data so user can log in again later.
									await AsyncStorage.removeItem('usuarioNome');
					} catch (err) {
						console.log('Erro ao limpar usuário no logout', err);
					}
					setUsuario(null);
					setHistorico([]);
					navigation.replace("Login");
				},
			},
		]);
	};

	return (
		<SafeAreaView style={styles.container}>
			<ScrollView style={styles.scrollView}>
				{/* Header */}
				<View style={styles.header}>
					<View style={styles.titleRow}>
						<TouchableOpacity onPress={() => navigation.goBack()} accessibilityLabel="Voltar">
							<View style={styles.titleIcon}>
								<Text style={styles.titleIconText}>‹</Text>
							</View>
						</TouchableOpacity>
						<Text style={styles.titulo}>Meu Perfil</Text>
					</View>
				</View>

				{/* Avatar e Info Básica */}
				<View style={styles.avatarSection}>
					<View style={styles.avatar}>
						<Text style={styles.iniciais}>{usuario ? usuario.nome.charAt(0).toUpperCase() : ''}</Text>
					</View>
					<Text style={styles.nome}>{usuario ? usuario.nome : 'Usuário'}</Text>
					<Text style={styles.email}>{usuario ? usuario.email : ''}</Text>
				</View>

				{/* Informações Pessoais */}
				<View style={styles.secao}>
					<Text style={styles.titulSecao}>Informações Pessoais</Text>
					<View style={styles.infoCard}>
						<View style={styles.infoRow}>
							<Text style={styles.label}>Telefone</Text>
							<Text style={styles.valor}>{usuario ? usuario.telefone : ''}</Text>
						</View>
						<View style={[styles.infoRow, styles.borderTop]}>
							<Text style={styles.label}>CPF/CNPJ</Text>
							<Text style={styles.valor}>{usuario ? usuario.documento : ''}</Text>
						</View>
					</View>
				</View>

				{/* Estatísticas */}
				<View style={styles.secao}>
					<Text style={styles.titulSecao}>Estatísticas</Text>
					<View style={styles.statsContainer}>
						<View style={styles.statCard}>
							<Text style={styles.statNumero}>{historico ? historicalCount(historico) : (usuario ? usuario.alugueisTotal : 0)}</Text>
							<Text style={styles.statLabel}>Aluguéis</Text>
						</View>
						<View style={styles.statCard}>
							<Text style={styles.statNumero}>{historico ? totalKm(historico) : (usuario ? usuario.quilometrosPercorridos : 0)}</Text>
							<Text style={styles.statLabel}>Km Percorridos</Text>
						</View>
					</View>
				</View>

				{/* Menu */}
				<View style={styles.secao}>
					<Text style={styles.titulSecao}>Configurações</Text>
					<View style={styles.menuCard}>
						<TouchableOpacity
							style={styles.menuItem}
							onPress={() => navigation.navigate("Historico")}
						>
							<Text style={styles.menuLabel}>Histórico de Aluguéis</Text>
							<Text style={styles.menuArrow}>→</Text>
						</TouchableOpacity>
						<View style={styles.divider} />
						<View style={{ paddingHorizontal: 16, paddingVertical: 12 }}>
							<Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 8 }}>Acessibilidade</Text>
							<View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
								<Text style={{ fontSize: 14 }}>Modo Alto Contraste</Text>
								<Switch value={highContrast} onValueChange={(v) => setHighContrast(v)} />
							</View>
							<View style={{ height: 12 }} />
							<View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
								<Text style={{ fontSize: 14 }}>Leitor de Tela</Text>
								<Switch value={screenReader} onValueChange={(v) => setScreenReader(v)} />
							</View>
						</View>
						<TouchableOpacity
							style={styles.menuItem}
							onPress={() => navigation.navigate("Carteira")}
						>
							<Text style={styles.menuLabel}>Formas de Pagamento</Text>
							<Text style={styles.menuArrow}>→</Text>
						</TouchableOpacity>
						<View style={styles.divider} />
						<TouchableOpacity
							style={styles.menuItem}
							onPress={() => Alert.alert("Sobre", "byKeria v1.0.0")}
						>
							<Text style={styles.menuLabel}>Sobre</Text>
							<Text style={styles.menuArrow}>→</Text>
						</TouchableOpacity>
					</View>
				</View>

				{/* Botão Sair */}
				<TouchableOpacity style={styles.botaoSair} onPress={handleLogout}>
					<Text style={styles.textoBotaoSair}>Sair da Conta</Text>
				</TouchableOpacity>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#FFFFFF",
	},
	scrollView: {
		flex: 1,
		paddingHorizontal: 16,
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
	titleRow: {
		flexDirection: 'row',
		alignItems: 'center',
		marginTop: -8,
	},
	titleIcon: {
		width: 36,
		height: 36,
		borderRadius: 18,
		backgroundColor: '#F1F130',
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 10,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.2,
		shadowRadius: 1.41,
		elevation: 2,
	},
	titleIconText: {
		fontSize: 18,
		color: '#0A0A0A',
		fontWeight: '700',
	},
	titulo: {
		fontSize: 32,
		fontWeight: "bold",
		color: "#0A0A0A",
	},
	avatarSection: {
		alignItems: "center",
		paddingVertical: 24,
		marginBottom: 24,
		backgroundColor: "#F5F5F5",
		borderRadius: 16,
	},
	avatar: {
		width: 80,
		height: 80,
		borderRadius: 40,
		backgroundColor: "#F1F130",
		justifyContent: "center",
		alignItems: "center",
		marginBottom: 12,
	},
	iniciais: {
		fontSize: 32,
		fontWeight: "bold",
		color: "#0A0A0A",
	},
	nome: {
		fontSize: 20,
		fontWeight: "bold",
		color: "#0A0A0A",
		marginBottom: 4,
	},
	email: {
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
	infoCard: {
		backgroundColor: "#F5F5F5",
		borderRadius: 12,
		overflow: "hidden",
	},
	infoRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingVertical: 12,
		paddingHorizontal: 16,
	},
	borderTop: {
		borderTopWidth: 1,
		borderTopColor: "#E0E0E0",
	},
	label: {
		fontSize: 14,
		color: "#666",
		fontWeight: "500",
	},
	valor: {
		fontSize: 14,
		color: "#0A0A0A",
		fontWeight: "600",
	},
	statsContainer: {
		flexDirection: "row",
		gap: 12,
	},
	statCard: {
		flex: 1,
		backgroundColor: "#F1F130",
		borderRadius: 12,
		paddingVertical: 16,
		alignItems: "center",
	},
	statNumero: {
		fontSize: 28,
		fontWeight: "bold",
		color: "#0A0A0A",
		marginBottom: 4,
	},
	statLabel: {
		fontSize: 12,
		color: "#0A0A0A",
		fontWeight: "500",
	},
	menuCard: {
		backgroundColor: "#F5F5F5",
		borderRadius: 12,
		overflow: "hidden",
	},
	menuItem: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingVertical: 14,
		paddingHorizontal: 16,
	},
	menuLabel: {
		fontSize: 16,
		color: "#0A0A0A",
		fontWeight: "500",
	},
	menuArrow: {
		fontSize: 18,
		color: "#F1F130",
	},
	divider: {
		height: 1,
		backgroundColor: "#E0E0E0",
		marginHorizontal: 16,
	},
	botaoSair: {
		backgroundColor: "#E74C3C",
		borderRadius: 12,
		paddingVertical: 14,
		alignItems: "center",
		marginVertical: 24,
		marginBottom: 40,
	},
	textoBotaoSair: {
		fontSize: 16,
		fontWeight: "bold",
		color: "#FFFFFF",
	},
});

// Helpers
function historicalCount(hist) {
	try {
		return Array.isArray(hist) ? hist.length : 0;
	} catch (e) {
		return 0;
	}
}

function totalKm(hist) {
	try {
		if (!Array.isArray(hist)) return 0;
		return hist.reduce((sum, it) => sum + (it.km ? Number(it.km) : 0), 0);
	} catch (e) {
		return 0;
	}
}

