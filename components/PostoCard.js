import React from "react";
import { TouchableOpacity, View, Image, Text, StyleSheet } from "react-native";
import { useAccessibility } from '../contexts/AccessibilityContext';

export default function PostoCard({ posto, navigation }) {
	const { highContrast } = useAccessibility();
	const available = posto && Array.isArray(posto.bikes) ? posto.bikes.length : (posto && posto.bikeDisponivel ? posto.bikeDisponivel : 0);
	return (
		<TouchableOpacity 
			onPress={() => navigation.navigate('PopupPosto', { posto })}
			style={[styles.container, highContrast ? styles.containerHigh : null]}>
			<Image
				source={{ uri: posto.foto }}
				resizeMode="cover"
				style={styles.foto}
			/>
			<View style={styles.infoContainer}>
				<Text style={[styles.nome, highContrast ? styles.textHigh : null]}>{posto.nome}</Text>
				<Text style={[styles.id, highContrast ? styles.textHigh : null]}>ID: {posto.id}</Text>
				<Text style={[styles.capacidade, highContrast ? styles.textHigh : null]}>
					Disponíveis: {available} / {posto.capacidadeTotal}
				</Text>
			</View>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: "#F1EB41",
		borderRadius: 15,
		marginHorizontal: 15,
		marginBottom: 20,
		shadowColor: "#00000040",
		shadowOpacity: 0.3,
		shadowOffset: { width: 0, height: 4 },
		shadowRadius: 4,
		elevation: 4,
		overflow: "hidden",
	},
	foto: {
		width: "100%",
		height: 140,
	},
	infoContainer: {
		padding: 15,
		backgroundColor: "#F1EB41",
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
		marginBottom: 6,
	},
	capacidade: {
		color: "#49454F",
		fontSize: 14,
		fontWeight: "500",
	},
});

// High contrast styles appended
const highContrastStyles = StyleSheet.create({
	containerHigh: {
		backgroundColor: '#000000',
	},
	textHigh: {
		color: '#FFFFFF',
	}
});

// Merge highContrast styles into exported styles (simple approach)
Object.assign(styles, highContrastStyles);
