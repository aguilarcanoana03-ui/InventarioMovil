import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

const HomeScreen = ({ productos }) => {

  // 1. Calcular las estadísticas

  const totalProductos = productos.length;

  const totalUnidades = productos.reduce(
    (total, p) => total + p.stock, 0
  );

  const valorInventario = productos.reduce(
    (total, p) => total + p.precio * p.stock, 0
  );

  // 2. Buscar productos con stock bajo

  const productosStockBajo = productos.filter(
    p => p.stock <= p.stockMinimo
  );

  // 3. Interfaz

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        Inventario Móvil
      </Text>

      <Text style={styles.subtitle}>
        Resumen general del inventario
      </Text>

      {/* Valor total del inventario */}

      <View style={styles.mainCard}>

        <Text style={styles.mainLabel}>
          Valor del inventario
        </Text>

        <Text style={styles.mainValue}>
          {valorInventario.toLocaleString('es-PY')} Gs.
        </Text>

      </View>

      {/* Tarjetas de estadísticas */}

      <View style={styles.row}>

        <View style={styles.card}>

          <Text style={styles.label}>
            Productos
          </Text>

          <Text style={styles.number}>
            {totalProductos}
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.label}>
            Unidades
          </Text>

          <Text style={styles.number}>
            {totalUnidades}
          </Text>

        </View>

      </View>

      <View style={styles.alertCard}>

        <Text style={styles.alertLabel}>
          Productos con stock bajo
        </Text>

        <Text style={styles.alertNumber}>
          {productosStockBajo.length}
        </Text>

      </View>

      {/* Lista de productos con stock bajo */}

      <Text style={styles.sectionTitle}>
        Alertas de inventario
      </Text>

      {productosStockBajo.length === 0 && (

        <View style={styles.productCard}>

          <Text style={styles.success}>
            No hay productos con stock bajo.
          </Text>

        </View>

      )}

      {productosStockBajo.map(p => (

        <View key={p.id} style={styles.productCard}>

          <Text style={styles.productName}>
            {p.nombre}
          </Text>

          <Text style={styles.category}>
            {p.categoria}
          </Text>

          <Text style={styles.warning}>
            Stock actual: {p.stock} unidades
          </Text>

          <Text>
            Stock mínimo: {p.stockMinimo}
          </Text>

        </View>

      ))}

    </ScrollView>
  );
};

// 4. Estilos

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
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
    color: '#555555',
    marginTop: 10,
    marginBottom: 20,
  },

  mainCard: {
    backgroundColor: '#174C46',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
  },

  mainLabel: {
    color: '#ffffff',
    fontSize: 16,
  },

  mainValue: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 10,
  },

  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 15,
  },

  card: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 12,
  },

  label: {
    fontSize: 15,
    color: '#555555',
  },

  number: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#174C46',
    marginTop: 8,
  },

  alertCard: {
    backgroundColor: '#FFF0D9',
    borderRadius: 12,
    padding: 18,
    marginBottom: 20,
  },

  alertLabel: {
    fontSize: 16,
    color: '#B45309',
  },

  alertNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#B45309',
    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 15,
  },

  productCard: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },

  category: {
    color: '#777777',
    marginBottom: 8,
  },

  warning: {
    color: '#B45309',
    fontWeight: 'bold',
    marginBottom: 5,
  },

  success: {
    color: '#174C46',
    textAlign: 'center',
  },

});

export default HomeScreen;