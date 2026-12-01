import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import colors from '../theme/colors';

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
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >

      <Text style={styles.title}>
        Inventario Móvil
      </Text>

      <Text style={styles.subtitle}>
        Resumen general del inventario
      </Text>

      {/* Valor total del inventario */}

      <View style={styles.mainCard}>

        <Text style={styles.mainLabel}>
          VALOR DEL INVENTARIO
        </Text>

        <Text style={styles.mainValue}>
          {valorInventario.toLocaleString('es-PY')} Gs.
        </Text>

        <Text style={styles.mainDescription}>
          Valor total de las existencias actuales
        </Text>

      </View>

      {/* Estadísticas generales */}

      <Text style={styles.sectionTitle}>
        Resumen de existencias
      </Text>

      <View style={styles.row}>

        <View style={styles.card}>

          <Text style={styles.label}>
            Productos
          </Text>

          <Text style={styles.number}>
            {totalProductos}
          </Text>

          <Text style={styles.cardDescription}>
            Registrados
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.label}>
            Unidades
          </Text>

          <Text style={styles.number}>
            {totalUnidades}
          </Text>

          <Text style={styles.cardDescription}>
            Disponibles
          </Text>

        </View>

      </View>

      {/* Tarjeta de stock bajo */}

      <View style={[
        styles.alertCard,
        productosStockBajo.length === 0
          && styles.normalCard
      ]}>

        <Text style={[
          styles.alertLabel,
          productosStockBajo.length === 0
            && styles.normalText
        ]}>
          Productos con stock bajo
        </Text>

        <Text style={[
          styles.alertNumber,
          productosStockBajo.length === 0
            && styles.normalText
        ]}>
          {productosStockBajo.length}
        </Text>

        <Text style={styles.cardDescription}>
          {productosStockBajo.length === 0
            ? 'Existencias suficientes'
            : 'Productos que necesitan reposición'}
        </Text>

      </View>

      {/* Lista de alertas */}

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

        <View key={p.id} style={styles.warningCard}>

          <Text style={styles.productName}>
            {p.nombre}
          </Text>

          <Text style={styles.category}>
            {p.categoria}
          </Text>

          <Text style={styles.warning}>
            Stock actual: {p.stock} unidades
          </Text>

          <Text style={styles.minimum}>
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
    backgroundColor: colors.background,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: colors.text,
  },

  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: 8,
    marginBottom: 25,
  },

  mainCard: {
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primary,
    padding: 22,
    borderRadius: 16,
    marginBottom: 25,
  },

  mainLabel: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  mainValue: {
    color: colors.text,
    fontSize: 32,
    fontWeight: 'bold',
    marginVertical: 12,
  },

  mainDescription: {
    color: colors.textSecondary,
    fontSize: 12,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
  },

  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 15,
  },

  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    borderRadius: 14,
  },

  label: {
    fontSize: 15,
    color: colors.textSecondary,
  },

  number: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.accent,
    marginVertical: 8,
  },

  cardDescription: {
    fontSize: 12,
    color: colors.textSecondary,
  },

  alertCard: {
    backgroundColor: colors.warningBackground,
    borderWidth: 1,
    borderColor: colors.warning,
    borderRadius: 14,
    padding: 18,
    marginBottom: 25,
  },

  normalCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
  },

  alertLabel: {
    fontSize: 15,
    color: colors.warning,
    fontWeight: 'bold',
  },

  alertNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.warning,
    marginVertical: 8,
  },

  normalText: {
    color: colors.accent,
  },

  productCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    borderRadius: 12,
    marginBottom: 10,
  },

  warningCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
    borderLeftColor: colors.warning,
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
  },

  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },

  category: {
    fontSize: 14,
    color: colors.textSecondary,
    marginVertical: 8,
  },

  warning: {
    color: colors.warning,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  minimum: {
    color: colors.textSecondary,
    fontSize: 14,
  },

  success: {
    color: colors.success,
    textAlign: 'center',
    fontSize: 14,
  },

});

export default HomeScreen;