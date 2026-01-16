import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { useNavigation } from '@react-navigation/native';

export default function FloatingMenu(props) {
  const { highContrast } = useAccessibility();
  const navigation = props.navigation || useNavigation();
  return (
    <View style={[styles.container, highContrast ? { left: 12 } : null]} pointerEvents="auto">
      <TouchableOpacity
        accessibilityLabel="Ir para Perfil"
        style={[styles.btn, styles.topBtn, highContrast ? styles.btnHigh : null]}
        onPress={() => navigation.navigate('Perfil')}
      >
        <Text style={[styles.icon, highContrast ? styles.iconHigh : null]}>👤</Text>
      </TouchableOpacity>

      <TouchableOpacity
        accessibilityLabel="Ir para Início"
        style={[styles.btn, styles.bottomBtn, highContrast ? styles.btnHigh : null]}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={[styles.icon, highContrast ? styles.iconHigh : null]}>🏠</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    left: 18,
    width: 64,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
    elevation: 12,
  },
  btn: {
    backgroundColor: '#F1F130',
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00000040',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 4,
    elevation: 6,
    marginVertical: 6,
    zIndex: 1000,
  },
  topBtn: {
    marginBottom: 8,
  },
  bottomBtn: {
    marginTop: 0,
  },
  icon: {
    fontSize: 24,
  },
  btnHigh: {
    backgroundColor: '#000000',
  },
  iconHigh: {
    color: '#FFFFFF',
  },
});
