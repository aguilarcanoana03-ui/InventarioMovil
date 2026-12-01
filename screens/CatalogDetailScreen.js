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

export default function CatalogDetailScreen({ route }) {

  // 1. Recibir el ID del producto

  const { id } = route.params;

  // 2. Estados de la consulta

  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 3. Consultar el detalle del producto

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

  // 4. Ejecutar la consulta

  useEffect(() => {
    cargarDetalle();
  }, [cargarDetalle]);

  // 5. Estado de carga

  if (loading) {
    return (
      <View style={styles.center}>

        <ActivityIndicator
          size="large"
          color="#174C46"
        />

        <Text>Cargando detalle...</Text>

      </View>
    );
  }

  // 6. Estado de error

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

  // 7. Verificar si existe el producto

  if (!producto) {
    return (
      <View style={styles.center}>
        <Text>Producto no disponible.</Text>
      </View>
    );
  }

  // 8. Mostrar la información

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Image
        source={{ uri: producto.thumbnail }}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.title}>
        {producto.title}
      </Text>

      <Text style={styles.category}>
        {producto.category}
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Descripción
        </Text>

        <Text style={styles.description}>
          {producto.description}
        </Text>

        <Text style={styles.label}>
          Marca
        </Text>

        <Text style={styles.value}>
          {producto.brand || 'No especificada'}
        </Text>

        <Text style={styles.label}>
          Código de barras
        </Text>

        <Text style={styles.value}>
          {producto.meta?.barcode || 'No disponible'}
        </Text>

        <Text style={styles.label}>
          Precio de referencia
        </Text>

        <Text style={styles.value}>
          {producto.price}
        </Text>

        <Text style={styles.label}>
          Stock de referencia
        </Text>

        <Text style={styles.value}>
          {producto.stock} unidades
        </Text>

      </View>

      <View style={styles.notice}>

        <Text style={styles.noticeText}>
          Información obtenida de un catálogo externo.
          No corresponde a las existencias de tu inventario.
        </Text>

      </View>

    </ScrollView>
  );
}

// 9. Estilos

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
    gap: 15,
  },

  image: {
    width: '100%',
    height: 220,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#174C46',
  },

  category: {
    fontSize: 16,
    color: '#777777',
    marginTop: 5,
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
  },

  label: {
    fontSize: 14,
    color: '#777777',
    marginBottom: 5,
  },

  value: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 15,
  },

  description: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 22,
    marginBottom: 20,
  },

  notice: {
    backgroundColor: '#E5F0ED',
    padding: 15,
    borderRadius: 8,
  },

  noticeText: {
    color: '#174C46',
    fontSize: 13,
    lineHeight: 20,
  },

  error: {
    color: '#C0392B',
    textAlign: 'center',
  },

  button: {
    backgroundColor: '#174C46',
    padding: 15,
    borderRadius: 8,
  },

  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },

});