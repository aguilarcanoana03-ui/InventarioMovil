import React from 'react';

import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

const ProductsScreen = ({ navigation, productos }) => {

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        Productos registrados ({productos.length})
      </Text>

      {/* Mensaje cuando la lista está vacía */}

      {productos.length === 0 && (
        <Text style={styles.empty}>
          No hay productos registrados.
        </Text>
      )}

      {/* Recorremos el arreglo de productos */}

      {productos.map(p => (

        <Pressable
          key={p.id}
          style={styles.card}
          onPress={() =>
            navigation.navigate('ProductDetail', {
              id: p.id
            })
          }
        >

          <Text style={styles.productName}>
            {p.nombre}
          </Text>

          <Text style={styles.category}>
            {p.categoria}
          </Text>

          <Text>Código: {p.codigoBarras}</Text>

          <Text>Precio: {p.precio} Gs.</Text>

          <Text style={styles.stock}>
            Stock: {p.stock} unidades
          </Text>

          <Text style={styles.detail}>
            Ver detalles ›
          </Text>

        </Pressable>

      ))}

    </ScrollView>
  );
};

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#174C46',
    marginBottom: 20,
  },

  empty: {
    color: '#777777',
    textAlign: 'center',
    marginTop: 30,
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#dddddd',
  },

  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#174C46',
  },

  category: {
    color: '#777777',
    marginBottom: 10,
  },

  stock: {
    fontWeight: 'bold',
    marginTop: 5,
  },

  detail: {
    color: '#174C46',
    fontWeight: 'bold',
    textAlign: 'right',
    marginTop: 10,
  },

});

export default ProductsScreen;