import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

const ProductDetailScreen = ({
  route,
  navigation,
  productos,
  onDelete,
}) => {

  // 1. Recibimos el identificador del producto

  const { id } = route.params;

  // 2. Buscamos el producto en el arreglo

  const producto = productos.find(
    p => p.id === id
  );

  // 3. Verificamos que el producto exista

  if (!producto) {
    return (
      <View style={styles.container}>
        <Text>Producto no encontrado.</Text>
      </View>
    );
  }

  // 4. Función para eliminar el producto

  function eliminarProducto() {

    Alert.alert(
      'Eliminar producto',
      '¿Estás segura de eliminar este producto?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            onDelete(id);
            navigation.goBack();
          },
        },
      ]
    );
  }

  // 5. Interfaz

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        {producto.nombre}
      </Text>

      <Text style={styles.category}>
        {producto.categoria}
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Código de barras
        </Text>

        <Text style={styles.value}>
          {producto.codigoBarras}
        </Text>

        <Text style={styles.label}>
          Precio unitario
        </Text>

        <Text style={styles.value}>
          {producto.precio} Gs.
        </Text>

        <Text style={styles.label}>
          Stock mínimo
        </Text>

        <Text style={styles.value}>
          {producto.stockMinimo} unidades
        </Text>

      </View>

      <View style={styles.stockCard}>

        <Text style={styles.stockLabel}>
          Existencias actuales
        </Text>

        <Text style={styles.stockNumber}>
          {producto.stock}
        </Text>

        <Text style={styles.stockLabel}>
          Unidades disponibles
        </Text>

      </View>

      <Pressable
        style={styles.deleteButton}
        onPress={eliminarProducto}
      >
        <Text style={styles.buttonText}>
          Eliminar producto
        </Text>
      </Pressable>

    </ScrollView>
  );
};

// 6. Estilos

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#174C46',
  },

  category: {
    fontSize: 16,
    color: '#777777',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
  },

  label: {
    fontSize: 14,
    color: '#777777',
    marginBottom: 5,
  },

  value: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  stockCard: {
    backgroundColor: '#174C46',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },

  stockLabel: {
    color: '#ffffff',
    fontSize: 16,
  },

  stockNumber: {
    color: '#ffffff',
    fontSize: 45,
    fontWeight: 'bold',
    marginVertical: 10,
  },

  deleteButton: {
    backgroundColor: '#C0392B',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },

});

export default ProductDetailScreen;