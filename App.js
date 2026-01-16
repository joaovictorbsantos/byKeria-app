import React, { useEffect } from 'react';
import AppNavigator from './navigation/AppNavigator';
import migrateIds from './utils/migrateIds';
import { AccessibilityProvider } from './contexts/AccessibilityContext';

export default function App() {
  useEffect(() => {
    (async () => {
      try {
        await migrateIds();
      } catch (e) {
        console.log('App migration error', e);
      }
    })();
  }, []);

  return (
    <AccessibilityProvider>
      <AppNavigator />
    </AccessibilityProvider>
  );
}
