import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import FloatingMenu from '../components/FloatingMenu';
import { useNavigationState } from '@react-navigation/native';

import LoginScreen from '../screens/LoginScreen';
import CadastroScreen from '../screens/CadastroScreen';
import HomeScreen from '../screens/HomeScreen';
import MapaExtendidoScreen from '../screens/MapaExtendidoScreen';
import PopupPostoScreen from '../screens/PopupPostoScreen';
import FormaPagamentoScreen from '../screens/FormaPagamentoScreen';
import AdicionarCartaoScreen from '../screens/AdicionarCartaoScreen';
import CarteiraScreen from '../screens/CarteiraScreen';
import CodigoRetiradaScreen from '../screens/CodigoRetiradaScreen';
import PerfilScreen from '../screens/PerfilScreen';
import HistoricoScreen from '../screens/HistoricoScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Cadastro" component={CadastroScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="MapaExtendido" component={MapaExtendidoScreen} />
        <Stack.Screen 
          name="PopupPosto" 
          component={PopupPostoScreen}
          options={{
            presentation: 'transparentModal',
            animationEnabled: true,
            gestureEnabled: true,
            cardOverlayEnabled: false,
          }}
        />
        <Stack.Screen name="FormaPagamento" component={FormaPagamentoScreen} />
        <Stack.Screen name="AdicionarCartao" component={AdicionarCartaoScreen} />
        <Stack.Screen name="Carteira" component={CarteiraScreen} />
        <Stack.Screen name="CodigoRetirada" component={CodigoRetiradaScreen} />
        <Stack.Screen name="Perfil" component={PerfilScreen} />
        <Stack.Screen name="Historico" component={HistoricoScreen} />
      </Stack.Navigator>
      <FloatingMenuConditional />
    </NavigationContainer>
  );
}

function FloatingMenuConditional() {
  const routeName = useNavigationState((state) => {
    if (!state) return null;
    const route = state.routes[state.index];
    return route ? route.name : null;
  });
  if (routeName === 'Login' || routeName === 'Cadastro') return null;
  return <FloatingMenu />;
}
