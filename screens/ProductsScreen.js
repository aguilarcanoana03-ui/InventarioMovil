import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Image,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';

import colors from '../theme/colors';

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

          <Pressable

            style={styles.card}

            onPress={() =>
              navigation.navigate('ProductDetail', {
                id: item.id
              })
            }

          >

            <View style={styles.row}>

              {/* Fotografía */}

              {item.imagen ? (

                <Image
                  source={{ uri: item.imagen }}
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
                  {item.nombre}
                </Text>

                <Text style={styles.category}>
                  {item.categoria}
                </Text>

                <Text style={styles.description}>
                  Código: {item.codigoBarras}
                </Text>

                <Text style={styles.price}>
                  {item.precio.toLocaleString('es-PY')} Gs.
                </Text>

              </View>

            </View>

            <View style={styles.divider} />

            {/* Estado de las existencias */}

            <View style={styles.footer}>

              <View style={[
                styles.stockBadge,

                item.stock <= item.stockMinimo
                  ? styles.lowStockBadge
                  : styles.normalStockBadge
              ]}>

                <Text style={[
                  styles.stock,

                  item.stock <= item.stockMinimo
                    ? styles.lowStock
                    : styles.normalStock
                ]}>

                  Stock: {item.stock} unidades

                </Text>

              </View>

              <Text style={styles.detail}>
                Ver detalles ›
              </Text>

            </View>

            {item.stock <= item.stockMinimo && (

              <Text style={styles.warning}>
                Stock bajo · Reposición necesaria
              </Text>

            )}

          </Pressable>

        )}

      />

    </View>
  );
};

// 4. Estilos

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