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
} from "react-native";

export default function LoginScreen({ navigation }) {
	const [email, setEmail] = useState("");
	const [senha, setSenha] = useState("");
	const [loading, setLoading] = useState(false);
	const [erro, setErro] = useState("");

	const handleLogin = async () => {
		if (!email || !senha) {
			setErro("Preencha todos os campos");
			return;
		}

		setLoading(true);
		setErro("");

		try {
			// Pode ser aqui o erro
			import('@react-native-async-storage/async-storage').then(async (mod) => {
				const AsyncStorage = mod.default;
				try {
					const raw = await AsyncStorage.getItem('usuario');
					if (!raw) {
						setErro('Nenhuma conta encontrada. Por favor, cadastre-se.');
						setLoading(false);
						return;
					}
					const usuario = JSON.parse(raw);
					if (usuario.email === email && usuario.senha === senha) {
						navigation.replace('Home', { usuarioNome: usuario.nome });
					} else {
						setErro('Email ou senha incorretos');
					}
				} catch (e) {
					console.log('Erro ao ler usuário', e);
					setErro('Erro ao fazer login. Tente novamente!');
				}
				setLoading(false);
			});
		} catch (err) {
			setErro("Erro ao fazer login. Tente novamente!");
			setLoading(false);
		}
	};

	return (
		<SafeAreaView style={styles.container}>
			<KeyboardAvoidingView
				behavior={Platform.OS === "ios" ? "padding" : "height"}
				style={styles.container}
			>
				<View style={styles.content}>
					<View style={styles.header}>
						<Text style={styles.titulo}>byKeria</Text>
						<Text style={styles.subtitulo}>Alugue bikes com facilidade</Text>
					</View>

					<View style={styles.formContainer}>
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
							placeholder="Sua senha"
							placeholderTextColor="#999"
							value={senha}
							onChangeText={setSenha}
							secureTextEntry
							editable={!loading}
						/>

						{erro ? <Text style={styles.erro}>{erro}</Text> : null}

						<TouchableOpacity
							style={[styles.botaoLogin, loading && styles.botaoDesabilitado]}
							onPress={handleLogin}
							disabled={loading}
						>
							{loading ? (
								<ActivityIndicator color="#000" />
							) : (
								<Text style={styles.textoBotao}>Entrar</Text>
							)}
						</TouchableOpacity>
					</View>

					<View style={styles.footer}>
						<Text style={styles.textoFooter}>Não tem conta? </Text>
						<TouchableOpacity onPress={() => navigation.navigate("Cadastro")}>
							<Text style={styles.linkCadastro}>Cadastre-se aqui</Text>
						</TouchableOpacity>
					</View>
				</View>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#FFFFFF",
	},
	content: {
		flex: 1,
		paddingHorizontal: 20,
		justifyContent: "space-between",
		paddingVertical: 40,
	},
	header: {
		alignItems: "center",
		marginTop: 20,
	},
	titulo: {
		fontSize: 48,
		fontWeight: "bold",
		color: "#F1F130",
		marginBottom: 8,
		textShadowColor: "rgba(0, 0, 0, 0.1)",
		textShadowOffset: { width: 1, height: 1 },
		textShadowRadius: 3,
	},
	subtitulo: {
		fontSize: 16,
		color: "#666",
		textAlign: "center",
	},
	formContainer: {
		marginVertical: 40,
	},
	label: {
		fontSize: 16,
		fontWeight: "600",
		color: "#0A0A0A",
		marginBottom: 8,
		marginTop: 20,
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
	botaoLogin: {
		backgroundColor: "#F1F130",
		borderRadius: 12,
		paddingVertical: 14,
		alignItems: "center",
		marginTop: 30,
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
	},
	textoFooter: {
		fontSize: 14,
		color: "#666",
	},
	linkCadastro: {
		fontSize: 14,
		color: "#F1F130",
		fontWeight: "bold",
	},
});
