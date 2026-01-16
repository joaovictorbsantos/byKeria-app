import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";

export default function BikeCard({ bike, onRent }) {
	return (
		<View style={styles.container}>
			<View style={styles.content}>
				<Text style={styles.nome}>{bike.nome}</Text>
				<Text style={styles.id}>ID: {bike.id}</Text>
			</View>
			<TouchableOpacity 
				style={styles.botaoAlugar}
				onPress={() => onRent(bike)}
			>
				<Text style={styles.textoBotao}>Alugar</Text>
			</TouchableOpacity>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		width: 280,
		backgroundColor: "#F1EB41",
		borderRadius: 15,
		padding: 16,
		marginVertical: 10,
		shadowColor: "#00000040",
		shadowOpacity: 0.3,
		shadowOffset: { width: 0, height: 4 },
		shadowRadius: 4,
		elevation: 4,
		justifyContent: "space-between",
	},
	content: {
		marginBottom: 16,
	},
	nome: {
		color: "#0A0A0A",
		fontSize: 18,
		fontWeight: "bold",
		marginBottom: 8,
	},
	id: {
		color: "#49454F",
		fontSize: 14,
	},
	botaoAlugar: {
		backgroundColor: "#F1F130",
		borderRadius: 10,
		paddingVertical: 12,
		alignItems: "center",
	},
	textoBotao: {
		color: "#0A0A0A",
		fontSize: 16,
		fontWeight: "bold",
	},
});
