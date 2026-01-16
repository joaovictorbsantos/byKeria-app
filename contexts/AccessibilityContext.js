import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AccessibilityInfo } from 'react-native';

const KEY = 'accessibility_settings';
const AccessibilityContext = createContext(null);

export function AccessibilityProvider({ children }) {
  const [highContrast, setHighContrast] = useState(false);
  const [screenReader, setScreenReader] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setHighContrast(!!parsed.highContrast);
          setScreenReader(!!parsed.screenReader);
        }
      } catch (e) {
        console.log('Accessibility: erro ao ler', e);
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try {
        await AsyncStorage.setItem(KEY, JSON.stringify({ highContrast, screenReader }));
      } catch (e) {
        console.log('Accessibility: erro ao salvar', e);
      }
    })();
  }, [highContrast, screenReader, loaded]);

  useEffect(() => {
    if (screenReader) {
      AccessibilityInfo.announceForAccessibility('Leitor de tela ativado');
    } else if (loaded) {
      AccessibilityInfo.announceForAccessibility('Leitor de tela desativado');
    }
  }, [screenReader, loaded]);

  return (
    <AccessibilityContext.Provider value={{ highContrast, setHighContrast, screenReader, setScreenReader }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error('useAccessibility must be used within AccessibilityProvider');
  return ctx;
}

export default AccessibilityContext;
