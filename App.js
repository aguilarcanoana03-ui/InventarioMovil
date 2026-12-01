import React from 'react';

import {
  View,
  Text,
  ActivityIndicator,
  StatusBar,
  StyleSheet,
} from 'react-native';

import {
  NavigationContainer,
  DarkTheme,
} from '@react-navigation/native';

import {
  InventarioProvider,
  useInventario,
} from './context/InventarioContext';

import AppNavigator from './navigation/AppNavigator';

import colors from './theme/colors';


// 1. Personalizar el tema oscuro

const temaOscuro = {

  ...DarkTheme,

  colors: {

    ...DarkTheme.colors,

    primary: colors.accent,
    background: colors.background,
    card: colors.card,
    text: colors.text,
    border: colors.border,
    notification: colors.danger,

  },

};


// 2. Contenido principal de la aplicación

function AppContent() {

  const {
    datosCargados,
    errorCarga,
  } = useInventario();

  // Esperar a que se recuperen los datos

  if (!datosCargados) {

    return (
      <View style={styles.container}>

        <StatusBar barStyle="light-content" />

        {errorCarga ? (

          <Text style={styles.error}>
            {errorCarga}
          </Text>

        ) : (

          <>

            <ActivityIndicator
              size="large"
              color={colors.accent}
            />

            <Text style={styles.loadingText}>
              Cargando inventario...
            </Text>

          </>

        )}

      </View>
    );

  }

  // Mostrar la navegación principal

  return (

    <NavigationContainer theme={temaOscuro}>

      <StatusBar barStyle="light-content" />

      <AppNavigator />

    </NavigationContainer>

  );

}


// 3. Componente raíz

export default function App() {

  return (

    <InventarioProvider>

      <AppContent />

    </InventarioProvider>

  );

}


// 4. Estilos

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: colors.background,
  },

  error: {
    color: colors.danger,
    textAlign: 'center',
  },

  loadingText: {
    color: colors.text,
    marginTop: 15,
  },

});