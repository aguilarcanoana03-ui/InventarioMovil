import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MovementsScreen = () => {

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Historial de movimientos
      </Text>

      <Text style={styles.subtitle}>
        Entradas y salidas de productos
      </Text>

      <View style={styles.card}>
        <Text style={styles.empty}>
          No hay movimientos registrados.
        </Text>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#174C46',
  },

  subtitle: {
    fontSize: 16,
    color: '#555555',
    marginTop: 10,
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 10,
  },

  empty: {
    color: '#777777',
    textAlign: 'center',
  },

});

export default MovementsScreen;