import React from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

import colors from '../theme/colors';

export default function ProductCard({
  producto,
  onPress,
}) {

  // Comprobar si existe stock bajo

  const stockBajo =
    producto.stock <= producto.stockMinimo;

  return (

    <Pressable
      style={styles.card}
      onPress={onPress}
    >

      <View style={styles.row}>

        {/* Fotografía */}

        {producto.imagen ? (

          <Image
            source={{ uri: producto.imagen }}
            style={styles.image}
            resizeMode="contain"
          />

        ) : (

          <View style={styles.imagePlaceholder}>

            <Text style={styles.placeholderText}>
              Sin foto
            </Text>

          </View>

        )}

        {/* Información del producto */}

        <View style={styles.info}>

          <Text style={styles.name}>
            {producto.nombre}
          </Text>

          <Text style={styles.category}>
            {producto.categoria}
          </Text>

          <Text style={styles.description}>
            Código: {producto.codigoBarras}
          </Text>

          <Text style={styles.price}>
            {producto.precio.toLocaleString('es-PY')} Gs.
          </Text>

        </View>

      </View>

      <View style={styles.divider} />

      {/* Existencias */}

      <View style={styles.footer}>

        <View style={[
          styles.stockBadge,

          stockBajo
            ? styles.lowStockBadge
            : styles.normalStockBadge
        ]}>

          <Text style={[
            styles.stock,

            stockBajo
              ? styles.lowStock
              : styles.normalStock
          ]}>

            Stock: {producto.stock} unidades

          </Text>

        </View>

        <Text style={styles.detail}>
          Ver detalles ›
        </Text>

      </View>

      {stockBajo && (

        <Text style={styles.warning}>
          Stock bajo · Reposición necesaria
        </Text>

      )}

    </Pressable>

  );
}

// Estilos del componente

const styles = StyleSheet.create({

  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  image: {
    width: 85,
    height: 100,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
    marginRight: 14,
  },

  imagePlaceholder: {
    width: 85,
    height: 100,
    backgroundColor: colors.primaryLight,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  placeholderText: {
    fontSize: 12,
    color: colors.accent,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 6,
  },

  category: {
    fontSize: 13,
    color: colors.accent,
    marginBottom: 8,
  },

  description: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 6,
  },

  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 15,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },

  stockBadge: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },

  normalStockBadge: {
    backgroundColor: colors.primaryLight,
  },

  lowStockBadge: {
    backgroundColor: colors.warningBackground,
  },

  stock: {
    fontSize: 12,
    fontWeight: 'bold',
  },

  normalStock: {
    color: colors.accent,
  },

  lowStock: {
    color: colors.warning,
  },

  warning: {
    fontSize: 12,
    color: colors.warning,
    marginTop: 10,
  },

  detail: {
    color: colors.accent,
    fontWeight: 'bold',
    fontSize: 13,
  },

});