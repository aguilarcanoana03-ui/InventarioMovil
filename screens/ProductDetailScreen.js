import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
  Keyboard,
  Image,
} from 'react-native';

const ProductDetailScreen = ({
  route,
  navigation,
  productos,
  onDelete,
  onMove,
}) => {

  // 1. Estado de la cantidad

  const [cantidad, setCantidad] = useState('');

  // 2. Buscar el producto seleccionado

  const { id } = route.params;

  const producto = productos.find(
    p => p.id === id
  );

  if (!producto) {
    return (
      <View style={styles.container}>
        <Text>Producto no encontrado.</Text>
      </View>
    );
  }

  // 3. Comprobar stock bajo

  const stockBajo =
    producto.stock <= producto.stockMinimo;

  // 4. Registrar entradas y salidas

  function manejarMovimiento(tipo) {

    const cantidadNumero = Number(cantidad);

    if (
      !cantidad.trim() ||
      !Number.isInteger(cantidadNumero) ||
      cantidadNumero <= 0
    ) {

      Alert.alert(
        'Cantidad incorrecta',
        'Ingresá una cantidad entera mayor a cero.'
      );

      return;
    }

    if (
      tipo === 'salida' &&
      cantidadNumero > producto.stock
    ) {

      Alert.alert(
        'Stock insuficiente',
        'No hay suficientes unidades disponibles.'
      );

      return;
    }

    onMove(id, tipo, cantidadNumero);

    setCantidad('');

    Keyboard.dismiss();
  }

  // 5. NUEVO: abrir pantalla de edición

  function editarProducto() {

    navigation.navigate('EditProduct', {
      id: id
    });

  }

  // 6. Eliminar producto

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

  // 7. Interfaz

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >

      {/* Fotografía del producto */}

      {producto.imagen ? (

        <Image
          source={{ uri: producto.imagen }}
          style={styles.image}
          resizeMode="contain"
        />

      ) : (

        <View style={styles.imagePlaceholder}>

          <Text style={styles.placeholderText}>
            Sin fotografía
          </Text>

        </View>

      )}

      {/* Información del producto */}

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
          {producto.precio.toLocaleString('es-PY')} Gs.
        </Text>

        <Text style={styles.label}>
          Stock mínimo
        </Text>

        <Text style={styles.value}>
          {producto.stockMinimo} unidades
        </Text>

      </View>

      {/* Existencias actuales */}

      <View style={[
        styles.stockCard,
        stockBajo && styles.lowStockCard
      ]}>

        <Text style={styles.stockLabel}>
          Existencias actuales
        </Text>

        <Text style={styles.stockNumber}>
          {producto.stock}
        </Text>

        <Text style={styles.stockLabel}>
          Unidades disponibles
        </Text>

        {stockBajo && (

          <Text style={styles.warning}>
            ¡Alerta de stock bajo!
          </Text>

        )}

      </View>

      {/* Registrar movimiento */}

      <Text style={styles.subtitle}>
        Registrar movimiento
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ingresar cantidad"
        value={cantidad}
        onChangeText={setCantidad}
        keyboardType="numeric"
      />

      <View style={styles.buttonRow}>

        <Pressable
          style={styles.entryButton}
          onPress={() => manejarMovimiento('entrada')}
        >

          <Text style={styles.buttonText}>
            + Entrada
          </Text>

        </Pressable>

        <Pressable
          style={styles.exitButton}
          onPress={() => manejarMovimiento('salida')}
        >

          <Text style={styles.buttonText}>
            - Salida
          </Text>

        </Pressable>

      </View>

      {/* NUEVO: botón para editar producto */}

      <Pressable
        style={styles.editButton}
        onPress={editarProducto}
      >

        <Text style={styles.buttonText}>
          Editar producto
        </Text>

      </Pressable>

      {/* Eliminar producto */}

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

// 8. Estilos

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  image: {
    width: '100%',
    height: 220,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 20,
  },

  imagePlaceholder: {
    height: 120,
    backgroundColor: '#E5F0ED',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  placeholderText: {
    color: '#174C46',
    fontSize: 16,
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

  lowStockCard: {
    backgroundColor: '#B45309',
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

  warning: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 10,
  },

  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },

  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },

  entryButton: {
    flex: 1,
    backgroundColor: '#174C46',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },

  exitButton: {
    flex: 1,
    backgroundColor: '#B45309',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },

  // NUEVO: estilo del botón de edición

  editButton: {
    backgroundColor: '#2563A6',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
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