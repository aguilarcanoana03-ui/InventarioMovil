import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HomeScreen = ({ productos }) => {

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Inventario Móvil
      </Text>

      <Text style={styles.subtitle}>
        Bienvenido al sistema de inventario
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Productos registrados
        </Text>

        <Text style={styles.number}>
          {productos.length}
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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#174C46',
  },

  subtitle: {
    fontSize: 16,
    marginTop: 10,
    marginBottom: 20,
    color: '#555555',
  },

  card: {
    backgroundColor: '#174C46',
    padding: 20,
    borderRadius: 10,
  },

  label: {
    color: '#ffffff',
    fontSize: 16,
  },

  number: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: 'bold',
    marginTop: 10,
  },

});

export default HomeScreen;