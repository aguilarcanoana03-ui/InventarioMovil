import React from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

const MovementsScreen = ({ movimientos }) => {

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        Historial de movimientos
      </Text>

      <Text style={styles.subtitle}>
        Entradas y salidas de productos
      </Text>

      {/* Cantidad de movimientos registrados */}

      <Text style={styles.total}>
        Total de movimientos: {movimientos.length}
      </Text>

      {/* Mensaje si el historial está vacío */}

      {movimientos.length === 0 && (
        <View style={styles.card}>
          <Text style={styles.empty}>
            No hay movimientos registrados.
          </Text>
        </View>
      )}

      {/* Recorremos el arreglo de movimientos */}

      {movimientos.map(m => (

        <View key={m.id} style={styles.card}>

          <View style={styles.row}>

            <Text style={styles.productName}>
              {m.nombreProducto}
            </Text>

            <Text style={[
              styles.quantity,
              m.tipo === 'entrada'
                ? styles.entry
                : styles.exit
            ]}>
              {m.tipo === 'entrada' ? '+' : '-'}
              {m.cantidad}
            </Text>

          </View>

          <Text style={[
            styles.type,
            m.tipo === 'entrada'
              ? styles.entry
              : styles.exit
          ]}>
            {m.tipo === 'entrada' ? 'Entrada' : 'Salida'}
          </Text>

          <Text style={styles.reason}>
            Motivo: {m.motivo}
          </Text>

          <Text style={styles.date}>
            {new Date(m.fecha).toLocaleString()}
          </Text>

        </View>

      ))}

    </ScrollView>
  );
};

// Estilos de la pantalla

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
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

  total: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  card: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#dddddd',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  productName: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },

  quantity: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 10,
  },

  type: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  entry: {
    color: '#174C46',
  },

  exit: {
    color: '#C0392B',
  },

  reason: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 5,
  },

  date: {
    fontSize: 12,
    color: '#777777',
  },

  empty: {
    color: '#777777',
    textAlign: 'center',
  },

});

export default MovementsScreen;