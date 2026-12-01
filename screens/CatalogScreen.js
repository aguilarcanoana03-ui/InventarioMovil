import React, {
  useState,
  useEffect,
  useCallback,
} from 'react';

import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

// 1. Dirección de la API

const API_URL = 'https://dummyjson.com/products?limit=30';

export default function CatalogScreen({ navigation }) {

  // 2. Estados de la consulta

  const [productosAPI, setProductosAPI] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 3. Obtener los productos de la API

  const cargarProductos = useCallback(async () => {

    setLoading(true);
    setError('');

    try {

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status}`);
      }

      const json = await response.json();

      setProductosAPI(json.products || []);

    } catch (e) {

      setProductosAPI([]);
      setError(`No se pudo cargar: ${e.message}`);

    } finally {

      setLoading(false);

    }

  }, []);

  // 4. Ejecutar la consulta al abrir la pantalla

  useEffect(() => {
    cargarProductos();
  }, [cargarProductos]);

  // 5. Estado de carga

  if (loading) {

    return (
      <View style={styles.center}>

        <ActivityIndicator
          size="large"
          color="#174C46"
        />

        <Text>Cargando productos...</Text>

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
          onPress={cargarProductos}
        >
          <Text style={styles.buttonText}>
            REINTENTAR
          </Text>
        </Pressable>

      </View>
    );
  }

  // 7. Mostrar los productos con FlatList

  return (
    <FlatList

      contentContainerStyle={styles.container}

      data={productosAPI}

      keyExtractor={item => item.id.toString()}

      ListEmptyComponent={
        <Text style={styles.empty}>
          No hay productos para mostrar.
        </Text>
      }

      renderItem={({ item }) => (

        <Pressable
          style={styles.card}
          onPress={() =>
            navigation.navigate('CatalogDetail', {
              id: item.id
            })
          }
        >

          <Image
            source={{ uri: item.thumbnail }}
            style={styles.image}
            resizeMode="contain"
          />

          <View style={styles.info}>

            <Text style={styles.name}>
              {item.title}
            </Text>

            <Text style={styles.category}>
              {item.category}
            </Text>

            <Text style={styles.detail}>
              Ver detalles ›
            </Text>

          </View>

        </Pressable>

      )}
    />
  );
}

// 8. Estilos

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 15,
    backgroundColor: '#f5f5f5',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
    gap: 15,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#dddddd',
  },

  image: {
    width: 75,
    height: 75,
    marginRight: 15,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },

  category: {
    fontSize: 14,
    color: '#777777',
    marginTop: 5,
  },

  detail: {
    color: '#174C46',
    fontWeight: 'bold',
    marginTop: 8,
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

  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: '#777777',
  },

});