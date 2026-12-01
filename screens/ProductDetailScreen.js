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
} from 'react-native';

const ProductDetailScreen = ({
  route,
  navigation,
  productos,
  onDelete,
  onMove,
}) => {

  // 1. Estado para ingresar la cantidad

  const [cantidad, setCantidad] = useState('');

  // 2. Recibir el identificador

  const { id } = route.params;

  // Buscar el producto seleccionado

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

  // 3. Comprobar si existe stock bajo

  const stockBajo =
    producto.stock <= producto.stockMinimo;

  // 4. Registrar entrada o salida

  function manejarMovimiento(tipo) {

    const cantidadNumero = Number(cantidad);

    // Validar la cantidad ingresada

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

    // Evitar salidas superiores al stock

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

    // Enviar el movimiento a App.js

    onMove(id, tipo, cantidadNumero);

    // Limpiar el campo y cerrar el teclado

    setCantidad('');
    Keyboard.dismiss();
  }

  // 5. Eliminar producto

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

  // 6. Interfaz

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >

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

      {/* Tarjeta de existencias */}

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

      {/* Formulario de movimientos */}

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

      {/* Botones de entrada y salida */}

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

      {/* Botón de eliminación */}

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

// 7. Estilos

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