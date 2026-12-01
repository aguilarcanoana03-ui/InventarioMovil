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

const ProductsScreen = ({ navigation, productos }) => {

  // 1. NUEVO: estado del buscador

  const [busqueda, setBusqueda] = useState('');

  // 2. NUEVO: filtrar productos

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
        Productos registrados ({productos.length})
      </Text>

      {/* Buscador */}

      <TextInput
        style={styles.searchInput}
        placeholder="Buscar nombre, categoría o código..."
        value={busqueda}
        onChangeText={setBusqueda}
      />

      <Text style={styles.results}>
        Resultados: {productosFiltrados.length}
      </Text>

      {/* Lista de productos */}

      <FlatList

        data={productosFiltrados}

        keyExtractor={item => item.id}

        keyboardShouldPersistTaps="handled"

        ListEmptyComponent={

          <Text style={styles.empty}>

            {productos.length === 0
              ? 'No hay productos registrados.'
              : 'No se encontraron productos.'}

          </Text>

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

              {/* Fotografía del producto */}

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

                <Text style={styles.description}>
                  Precio: {item.precio.toLocaleString('es-PY')} Gs.
                </Text>

                <Text style={[
                  styles.stock,

                  item.stock <= item.stockMinimo
                    ? styles.lowStock
                    : styles.normalStock

                ]}>

                  Stock: {item.stock} unidades

                </Text>

                {item.stock <= item.stockMinimo && (

                  <Text style={styles.warning}>
                    Stock bajo
                  </Text>

                )}

              </View>

            </View>

            <Text style={styles.detail}>
              Ver detalles ›
            </Text>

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
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#174C46',
    marginBottom: 15,
  },

  searchInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    marginBottom: 10,
  },

  results: {
    fontSize: 13,
    color: '#777777',
    marginBottom: 15,
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#dddddd',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  image: {
    width: 85,
    height: 100,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    marginRight: 12,
  },

  imagePlaceholder: {
    width: 85,
    height: 100,
    backgroundColor: '#E5F0ED',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  placeholderText: {
    fontSize: 12,
    color: '#174C46',
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#174C46',
    marginBottom: 4,
  },

  category: {
    fontSize: 13,
    color: '#777777',
    marginBottom: 8,
  },

  description: {
    fontSize: 13,
    color: '#333333',
    marginBottom: 4,
  },

  stock: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 5,
  },

  normalStock: {
    color: '#174C46',
  },

  lowStock: {
    color: '#B45309',
  },

  warning: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#B45309',
    marginTop: 4,
  },

  detail: {
    color: '#174C46',
    fontWeight: 'bold',
    textAlign: 'right',
    marginTop: 12,
  },

  empty: {
    textAlign: 'center',
    color: '#777777',
    marginTop: 30,
  },

});

export default ProductsScreen;