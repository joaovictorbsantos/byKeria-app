import React, { useState } from "react";
import {
	SafeAreaView,
	View,
	Text,
	TextInput,
	TouchableOpacity,
	StyleSheet,
	KeyboardAvoidingView,
	Platform,
	ActivityIndicator,
	ScrollView,
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CadastroScreen({ navigation }) {
	const [nome, setNome] = useState("");
	const [email, setEmail] = useState("");
	const [senha, setSenha] = useState("");
	const [confirmaSenha, setConfirmaSenha] = useState("");
	const [loading, setLoading] = useState(false);
	const [erro, setErro] = useState("");

	const handleCadastro = async () => {
		if (!nome || !email || !senha || !confirmaSenha) {
			setErro("Preencha todos os campos");
			return;
		}

		if (senha !== confirmaSenha) {
			setErro("As senhas não conferem");
			return;
		}

		if (senha.length < 6) {
			setErro("A senha deve ter pelo menos 6 caracteres");
			return;
		}

		setLoading(true);
		setErro("");

		try {
			
			// const response = await fetch('http://seu-backend.com/api/cadastro', {
			//   method: 'POST',
			//   headers: { 'Content-Type': 'application/json' },
			//   body: JSON.stringify({ nome, email, senha }),
			// });
			// const data = await response.json();

			// Salva o usuário no AsyncStorage (simula backend)
			const usuarioObj = {
				nome,
				email,
				senha,
				telefone: '',
				documento: '',
				alugueisTotal: 0,
				quilometrosPercorridos: 0,
			};

			try {
				await AsyncStorage.setItem('usuario', JSON.stringify(usuarioObj));
				await AsyncStorage.setItem('usuarioNome', nome);
			} catch (storageErr) {
				console.log('Aviso: Não foi possível salvar dados localmente', storageErr);
			}

			
			setTimeout(() => {
				navigation.replace("Home", { usuarioNome: nome });
				setLoading(false);
			}, 500);
		} catch (err) {
			setErro("Erro ao criar conta. Tente novamente!");
			setLoading(false);
		}
	};

	return (
		<SafeAreaView style={styles.container}>
			<KeyboardAvoidingView
				behavior={Platform.OS === "ios" ? "padding" : "height"}
				style={styles.container}
			>
				<ScrollView contentContainerStyle={styles.scrollContent}>
					<View style={styles.header}>
						<TouchableOpacity onPress={() => navigation.goBack()}>
							<Text style={styles.voltarBtn}>← Voltar</Text>
						</TouchableOpacity>
						<Text style={styles.titulo}>Criar Conta</Text>
						<Text style={styles.subtitulo}>Cadastre-se no byKeria</Text>
					</View>

					<View style={styles.formContainer}>
						<Text style={styles.label}>Nome Completo</Text>
						<TextInput
							style={styles.input}
							placeholder="Seu nome completo"
							placeholderTextColor="#999"
							value={nome}
							onChangeText={setNome}
							editable={!loading}
						/>

						<Text style={styles.label}>Email</Text>
						<TextInput
							style={styles.input}
							placeholder="seu@email.com"
							placeholderTextColor="#999"
							value={email}
							onChangeText={setEmail}
							keyboardType="email-address"
							editable={!loading}
						/>

						<Text style={styles.label}>Senha</Text>
						<TextInput
							style={styles.input}
							placeholder="Mínimo 6 caracteres"
							placeholderTextColor="#999"
							value={senha}
							onChangeText={setSenha}
							secureTextEntry
							editable={!loading}
						/>

						<Text style={styles.label}>Confirmar Senha</Text>
						<TextInput
							style={styles.input}
							placeholder="Digite a senha novamente"
							placeholderTextColor="#999"
							value={confirmaSenha}
							onChangeText={setConfirmaSenha}
							secureTextEntry
							editable={!loading}
						/>

						{erro ? <Text style={styles.erro}>{erro}</Text> : null}

						<TouchableOpacity
							style={[styles.botaoCadastro, loading && styles.botaoDesabilitado]}
							onPress={handleCadastro}
							disabled={loading}
						>
							{loading ? (
								<ActivityIndicator color="#000" />
							) : (
								<Text style={styles.textoBotao}>Cadastrar</Text>
							)}
						</TouchableOpacity>
					</View>

					<View style={styles.footer}>
						<Text style={styles.textoFooter}>Já tem conta? </Text>
						<TouchableOpacity onPress={() => navigation.navigate("Login")}>
							<Text style={styles.linkLogin}>Faça login aqui</Text>
						</TouchableOpacity>
					</View>
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#FFFFFF",
	},
	scrollContent: {
		flexGrow: 1,
		paddingHorizontal: 20,
		paddingVertical: 20,
	},
	header: {
		marginBottom: 30,
	},
	voltarBtn: {
		fontSize: 16,
		color: "#F1F130",
		fontWeight: "600",
		marginBottom: 16,
	},
	titulo: {
		fontSize: 32,
		fontWeight: "bold",
		color: "#0A0A0A",
		marginBottom: 8,
	},
	subtitulo: {
		fontSize: 16,
		color: "#666",
	},
	formContainer: {
		marginVertical: 20,
	},
	label: {
		fontSize: 16,
		fontWeight: "600",
		color: "#0A0A0A",
		marginBottom: 8,
		marginTop: 16,
	},
	input: {
		borderWidth: 1,
		borderColor: "#E0E0E0",
		borderRadius: 12,
		paddingVertical: 12,
		paddingHorizontal: 16,
		fontSize: 16,
		color: "#0A0A0A",
		backgroundColor: "#F5F5F5",
	},
	erro: {
		color: "#E74C3C",
		fontSize: 14,
		marginTop: 8,
		marginBottom: 16,
	},
	botaoCadastro: {
		backgroundColor: "#F1F130",
		borderRadius: 12,
		paddingVertical: 14,
		alignItems: "center",
		marginTop: 24,
		shadowColor: "#00000040",
		shadowOpacity: 0.3,
		shadowOffset: { width: 0, height: 4 },
		shadowRadius: 4,
		elevation: 4,
	},
	botaoDesabilitado: {
		opacity: 0.6,
	},
	textoBotao: {
		fontSize: 18,
		fontWeight: "bold",
		color: "#0A0A0A",
	},
	footer: {
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center",
		marginTop: 30,
	},
	textoFooter: {
		fontSize: 14,
		color: "#666",
	},
	linkLogin: {
		fontSize: 14,
		color: "#F1F130",
		fontWeight: "bold",
	},
});
