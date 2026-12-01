import React, {
  useState,
  useEffect,
  useCallback,
} from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import colors from '../theme/colors';

// Categorías en español

const nombresCategorias = {
  laptops: 'Notebooks',
  smartphones: 'Celulares',
  tablets: 'Tablets',
  'mobile-accessories': 'Accesorios',
};

export default function CatalogDetailScreen({ route }) {

  // 1. Recibir el ID del producto

  const { id } = route.params;

  // 2. Estados de la consulta

  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 3. Consultar la API

  const cargarDetalle = useCallback(async () => {

    setLoading(true);
    setError('');

    try {

      const response = await fetch(
        `https://dummyjson.com/products/${id}`
      );

      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status}`);
      }

      const json = await response.json();

      setProducto(json);

    } catch (e) {

      setProducto(null);
      setError(`No se pudo cargar: ${e.message}`);

    } finally {

      setLoading(false);

    }

  }, [id]);

  useEffect(() => {
    cargarDetalle();
  }, [cargarDetalle]);

  // 4. Estado de carga

  if (loading) {

    return (
      <View style={styles.center}>

        <ActivityIndicator
          size="large"
          color={colors.accent}
        />

        <Text style={styles.subtitle}>
          Cargando detalle...
        </Text>

      </View>
    );
  }

  // 5. Estado de error

  if (error) {

    return (
      <View style={styles.center}>

        <Text style={styles.error}>
          {error}
        </Text>

        <Pressable
          style={styles.button}
          onPress={cargarDetalle}
        >

          <Text style={styles.buttonText}>
            REINTENTAR
          </Text>

        </Pressable>

      </View>
    );
  }

  if (!producto) {

    return (
      <View style={styles.center}>
        <Text style={styles.subtitle}>
          Producto no disponible.
        </Text>
      </View>
    );
  }

  // 6. Interfaz

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* Fotografía */}

      <Image
        source={{ uri: producto.thumbnail }}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Categoría y nombre */}

      <Text style={styles.category}>
        {nombresCategorias[producto.category]
          || producto.category}
      </Text>

      <Text style={styles.title}>
        {producto.title}
      </Text>

      <Text style={styles.brand}>
        {producto.brand || 'Marca no especificada'}
      </Text>

      {/* Precio */}

      <View style={styles.priceCard}>

        <Text style={styles.priceLabel}>
          Precio de referencia
        </Text>

        <Text style={styles.price}>
          {producto.price}
        </Text>

        <Text style={styles.subtitle}>
          Valor proporcionado por la API
        </Text>

      </View>

      {/* Información del producto */}

      <Text style={styles.sectionTitle}>
        Información del producto
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Descripción
        </Text>

        <Text style={styles.description}>
          {producto.description}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>
          Marca
        </Text>

        <Text style={styles.value}>
          {producto.brand || 'No especificada'}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>
          Código de barras
        </Text>

        <Text style={styles.value}>
          {producto.meta?.barcode || 'No disponible'}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>
          Stock de referencia
        </Text>

        <Text style={styles.value}>
          {producto.stock} unidades
        </Text>

      </View>

      {/* Aviso del catálogo externo */}

      <View style={styles.notice}>

        <Text style={styles.noticeTitle}>
          Catálogo externo
        </Text>

        <Text style={styles.noticeText}>
          Los datos provienen de DummyJSON y son
          demostrativos. No corresponden a las
          existencias de tu inventario.
        </Text>

      </View>

    </ScrollView>
  );
}

// 7. Estilos

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: colors.background,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: colors.background,
    gap: 15,
  },

  image: {
    width: '100%',
    height: 240,
    backgroundColor: '#E2E8F0',
    borderRadius: 14,
    marginBottom: 20,
  },

  category: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 6,
  },

  brand: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },

  priceCard: {
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 14,
    padding: 20,
    marginBottom: 25,
  },

  priceLabel: {
    fontSize: 15,
    color: colors.accent,
  },

  price: {
    color: colors.text,
    fontSize: 34,
    fontWeight: 'bold',
    marginVertical: 8,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
  },

  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 20,
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 6,
  },

  value: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
  },

  description: {
    fontSize: 15,
    color: colors.text,
    lineHeight: 23,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 18,
  },

  notice: {
    backgroundColor: colors.primaryLight,
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,
  },

  noticeTitle: {
    color: colors.accent,
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  noticeText: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },

  error: {
    color: colors.danger,
    textAlign: 'center',
  },

  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 8,
  },

  buttonText: {
    color: colors.white,
    fontWeight: 'bold',
  },

});