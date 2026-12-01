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

// NUEVO: importar servicio y constantes

import { getProductList } from '../services/productService';

import { NOMBRES_CATEGORIAS } from '../constants/api';

export default function CatalogScreen({ navigation }) {

  // 1. Estados

  const [productosAPI, setProductosAPI] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 2. Obtener productos mediante el servicio

  const cargarProductos = useCallback(async () => {

    setLoading(true);
    setError('');

    try {

      const datos = await getProductList();

      setProductosAPI(datos);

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

  // 3. Estado de carga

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

  // 4. Estado de error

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

  // 5. Interfaz del catálogo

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
                {NOMBRES_CATEGORIAS[item.category]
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

// 6. Estilos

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