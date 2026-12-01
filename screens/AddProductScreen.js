import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

const AddProductScreen = ({ productos, onAdd }) => {

  // 1. Estados del formulario

  const [nombre, setNombre] = useState('');
  const [codigoBarras, setCodigoBarras] = useState('');
  const [categoria, setCategoria] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [stockMinimo, setStockMinimo] = useState('5');

  // 2. Validación de campos

  function validar() {
    if (
      !nombre.trim() ||
      !codigoBarras.trim() ||
      !categoria.trim() ||
      !precio.trim() ||
      !stock.trim() ||
      !stockMinimo.trim()
    ) {
      return false;
    }

    return true;
  }

  // 3. Registrar producto

  function guardarProducto() {

    if (!validar()) {
      Alert.alert(
        'Campos incompletos',
        'Completá todos los campos.'
      );
      return;
    }

    const precioNumero = Number(precio);
    const stockNumero = Number(stock);
    const minimoNumero = Number(stockMinimo);

    // Validación de valores numéricos

    if (
      !Number.isFinite(precioNumero) ||
      precioNumero < 0 ||
      !Number.isInteger(stockNumero) ||
      stockNumero < 0 ||
      !Number.isInteger(minimoNumero) ||
      minimoNumero < 0
    ) {
      Alert.alert(
        'Datos incorrectos',
        'Ingresá valores numéricos válidos.'
      );
      return;
    }

    // Comprobar códigos repetidos

    const existe = productos.some(
      p => p.codigoBarras === codigoBarras.trim()
    );

    if (existe) {
      Alert.alert(
        'Producto existente',
        'El código de barras ya está registrado.'
      );
      return;
    }

    // Crear el nuevo producto

    const nuevoProducto = {
      id: Date.now().toString(),
      nombre: nombre.trim(),
      codigoBarras: codigoBarras.trim(),
      categoria: categoria.trim(),
      precio: precioNumero,
      stock: stockNumero,
      stockMinimo: minimoNumero,
      imagen: null,
    };

    // Enviar el producto a App.js

    onAdd(nuevoProducto);

    // Limpiar el formulario

    setNombre('');
    setCodigoBarras('');
    setCategoria('');
    setPrecio('');
    setStock('');
    setStockMinimo('5');

    Alert.alert(
      'Registro exitoso',
      'Producto guardado correctamente.'
    );
  }

  // 4. Interfaz

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >

      <Text style={styles.title}>
        Registrar producto
      </Text>

      <Text style={styles.label}>Nombre</Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre del producto"
        value={nombre}
        onChangeText={setNombre}
      />

      <Text style={styles.label}>Código de barras</Text>

      <TextInput
        style={styles.input}
        placeholder="Código de barras"
        value={codigoBarras}
        onChangeText={setCodigoBarras}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Categoría</Text>

      <TextInput
        style={styles.input}
        placeholder="Categoría"
        value={categoria}
        onChangeText={setCategoria}
      />

      <Text style={styles.label}>Precio unitario</Text>

      <TextInput
        style={styles.input}
        placeholder="Precio en guaraníes"
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Stock inicial</Text>

      <TextInput
        style={styles.input}
        placeholder="Stock inicial"
        value={stock}
        onChangeText={setStock}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Stock mínimo</Text>

      <TextInput
        style={styles.input}
        placeholder="Stock mínimo"
        value={stockMinimo}
        onChangeText={setStockMinimo}
        keyboardType="numeric"
      />

      <Pressable
        style={styles.button}
        onPress={guardarProducto}
      >
        <Text style={styles.buttonText}>
          Guardar producto
        </Text>
      </Pressable>

    </ScrollView>
  );
};

// 5. Estilos

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#174C46',
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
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

  button: {
    backgroundColor: '#174C46',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 5,
  },

  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },

});

export default AddProductScreen;