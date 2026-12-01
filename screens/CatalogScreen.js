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

import colors from '../theme/colors';

// 1. Consultar todos los productos

const API_URL = 'https://dummyjson.com/products?limit=0';

// 2. Categorías tecnológicas

const categoriasTecnologicas = [
  'laptops',
  'smartphones',
  'tablets',
  'mobile-accessories',
];

// Traducir los nombres de las categorías

const nombresCategorias = {
  laptops: 'Notebooks',
  smartphones: 'Celulares',
  tablets: 'Tablets',
  'mobile-accessories': 'Accesorios',
};

export default function CatalogScreen({ navigation }) {

  const [productosAPI, setProductosAPI] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 3. Consultar la API

  const cargarProductos = useCallback(async () => {

    setLoading(true);
    setError('');

    try {

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status}`);
      }

      const json = await response.json();

      // Seleccionar solamente productos tecnológicos

      const productosTecnologicos =
        (json.products || []).filter(p =>
          categoriasTecnologicas.includes(p.category)
        );

      setProductosAPI(productosTecnologicos);

    } catch (e) {

      setProductosAPI([]);
      setError(`No se pudo cargar: ${e.message}`);

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {
    cargarProductos();
  }, [cargarProductos]);

  // 4. Estado de carga

  if (loading) {

    return (
      <View style={styles.center}>

        <ActivityIndicator
          size="large"
          color={colors.accent}
        />

        <Text style={styles.subtitle}>
          Cargando productos...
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
          onPress={cargarProductos}
        >

          <Text style={styles.buttonText}>
            REINTENTAR
          </Text>

        </Pressable>

      </View>
    );
  }

  // 6. Interfaz del catálogo

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Tecnología
      </Text>

      <Text style={styles.subtitle}>
        Explorá el catálogo externo
      </Text>

      <Text style={styles.total}>
        {productosAPI.length} productos disponibles
      </Text>

      <FlatList

        data={productosAPI}

        keyExtractor={item => item.id.toString()}

        showsVerticalScrollIndicator={false}

        ListEmptyComponent={
          <Text style={styles.empty}>
            No hay productos disponibles.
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
                {nombresCategorias[item.category]
                  || item.category}
              </Text>

              <Text style={styles.detail}>
                Ver detalles ›
              </Text>

            </View>

          </Pressable>

        )}

      />

    </View>
  );
}

// 7. Estilos del nuevo diseño

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 18,
    backgroundColor: colors.background,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: colors.background,
    gap: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    marginBottom: 12,
  },

  total: {
    fontSize: 13,
    color: colors.accent,
    marginBottom: 18,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },

  image: {
    width: 85,
    height: 85,
    marginRight: 15,
    backgroundColor: '#E2E8F0',
    borderRadius: 8,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
  },

  category: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 6,
  },

  detail: {
    color: colors.accent,
    fontWeight: 'bold',
    marginTop: 10,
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

  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: colors.textSecondary,
  },

});