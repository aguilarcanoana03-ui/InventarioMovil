import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
} from 'react-native';

import colors from '../theme/colors';
import ProductCard from '../components/ProductCard';

const ProductsScreen = ({ navigation, productos }) => {

  // 1. Estado del buscador

  const [busqueda, setBusqueda] = useState('');

  // 2. Filtrar productos

  const textoBusqueda = busqueda.trim().toLowerCase();

  const productosFiltrados = productos.filter(p =>

    p.nombre.toLowerCase().includes(textoBusqueda) ||

    p.categoria.toLowerCase().includes(textoBusqueda) ||

    p.codigoBarras.toLowerCase().includes(textoBusqueda)

  );

  // 3. Interfaz

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Mis productos
      </Text>

      <Text style={styles.subtitle}>
        Administrá los productos de tu inventario
      </Text>

      {/* Buscador */}

      <TextInput
        style={styles.searchInput}
        placeholder="Buscar nombre, categoría o código..."
        placeholderTextColor={colors.textSecondary}
        selectionColor={colors.accent}
        value={busqueda}
        onChangeText={setBusqueda}
      />

      {/* Cantidad de productos */}

      <View style={styles.summary}>

        <Text style={styles.results}>
          Resultados: {productosFiltrados.length}
        </Text>

        <Text style={styles.total}>
          Total: {productos.length}
        </Text>

      </View>

      {/* Lista de productos */}

      <FlatList

        data={productosFiltrados}

        keyExtractor={item => item.id}

        keyboardShouldPersistTaps="handled"

        showsVerticalScrollIndicator={false}

        ListEmptyComponent={

          <View style={styles.emptyCard}>

            <Text style={styles.empty}>

              {productos.length === 0
                ? 'No hay productos registrados.'
                : 'No se encontraron productos.'}

            </Text>

          </View>

        }

        renderItem={({ item }) => (

          <ProductCard

            producto={item}

            onPress={() =>
              navigation.navigate('ProductDetail', {
                id: item.id
              })
            }

          />

        )}

      />

    </View>
  );
};

// 4. Estilos exclusivos de la pantalla

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 18,
    backgroundColor: colors.background,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 20,
  },

  searchInput: {
    backgroundColor: colors.input,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: colors.text,
    marginBottom: 15,
  },

  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  results: {
    fontSize: 13,
    color: colors.textSecondary,
  },

  total: {
    fontSize: 13,
    color: colors.accent,
    fontWeight: 'bold',
  },

  emptyCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 25,
    marginTop: 10,
  },

  empty: {
    textAlign: 'center',
    color: colors.textSecondary,
  },

});

export default ProductsScreen;