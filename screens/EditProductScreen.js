import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

const EditProductScreen = ({
  route,
  navigation,
  productos,
  onEdit,
}) => {

  // 1. Buscar el producto seleccionado

  const { id } = route.params;

  const producto = productos.find(
    p => p.id === id
  );

  // 2. Cargar los datos actuales en el formulario

  const [nombre, setNombre] = useState(
    producto?.nombre || ''
  );

  const [codigoBarras, setCodigoBarras] = useState(
    producto?.codigoBarras || ''
  );

  const [categoria, setCategoria] = useState(
    producto?.categoria || ''
  );

  const [precio, setPrecio] = useState(
    String(producto?.precio ?? '')
  );

  const [stockMinimo, setStockMinimo] = useState(
    String(producto?.stockMinimo ?? '')
  );

  // Comprobar que exista el producto

  if (!producto) {

    return (
      <View style={styles.container}>
        <Text>Producto no encontrado.</Text>
      </View>
    );

  }

  // 3. Guardar las modificaciones

  function guardarCambios() {

    // Validar campos vacíos

    if (
      !nombre.trim() ||
      !codigoBarras.trim() ||
      !categoria.trim() ||
      !precio.trim() ||
      !stockMinimo.trim()
    ) {

      Alert.alert(
        'Campos incompletos',
        'Completá todos los campos.'
      );

      return;
    }

    // Convertir textos a números

    const precioNumero = Number(precio);
    const minimoNumero = Number(stockMinimo);

    // Validar precio

    if (
      !Number.isFinite(precioNumero) ||
      precioNumero < 0
    ) {

      Alert.alert(
        'Precio incorrecto',
        'Ingresá un precio válido.'
      );

      return;
    }

    // Validar stock mínimo

    if (
      !Number.isInteger(minimoNumero) ||
      minimoNumero < 0
    ) {

      Alert.alert(
        'Stock incorrecto',
        'Ingresá una cantidad entera no negativa.'
      );

      return;
    }

    // Evitar códigos duplicados en otros productos

    const codigoExiste = productos.some(
      p =>
        p.id !== id &&
        p.codigoBarras === codigoBarras.trim()
    );

    if (codigoExiste) {

      Alert.alert(
        'Código duplicado',
        'Otro producto ya utiliza este código.'
      );

      return;
    }

    // Crear objeto con los datos modificados

    const cambios = {

      nombre: nombre.trim(),
      codigoBarras: codigoBarras.trim(),
      categoria: categoria.trim(),
      precio: precioNumero,
      stockMinimo: minimoNumero,

    };

    // Enviar los cambios a App.js

    onEdit(id, cambios);

    Alert.alert(
      'Cambios guardados',
      'El producto se actualizó correctamente.'
    );

    navigation.goBack();

  }

  // 4. Interfaz

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >

      <Text style={styles.title}>
        Editar producto
      </Text>

      <Text style={styles.subtitle}>
        Modificá los datos del producto.
      </Text>

      <Text style={styles.label}>
        Nombre del producto
      </Text>

      <TextInput
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
      />

      <Text style={styles.label}>
        Código de barras
      </Text>

      <TextInput
        style={styles.input}
        value={codigoBarras}
        onChangeText={setCodigoBarras}
        autoCapitalize="none"
      />

      <Text style={styles.label}>
        Categoría
      </Text>

      <TextInput
        style={styles.input}
        value={categoria}
        onChangeText={setCategoria}
      />

      <Text style={styles.label}>
        Precio unitario (Gs.)
      </Text>

      <TextInput
        style={styles.input}
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
      />

      <Text style={styles.label}>
        Stock mínimo
      </Text>

      <TextInput
        style={styles.input}
        value={stockMinimo}
        onChangeText={setStockMinimo}
        keyboardType="numeric"
      />

      {/* Información del stock actual */}

      <View style={styles.notice}>

        <Text style={styles.noticeTitle}>
          Stock actual: {producto.stock} unidades
        </Text>

        <Text style={styles.noticeText}>
          Para modificar las existencias, utilizá
          las entradas y salidas del inventario.
        </Text>

      </View>

      {/* Guardar cambios */}

      <Pressable
        style={styles.saveButton}
        onPress={guardarCambios}
      >

        <Text style={styles.buttonText}>
          Guardar cambios
        </Text>

      </Pressable>

      {/* Cancelar edición */}

      <Pressable
        style={styles.cancelButton}
        onPress={() => navigation.goBack()}
      >

        <Text style={styles.buttonText}>
          Cancelar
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
    fontSize: 26,
    fontWeight: 'bold',
    color: '#174C46',
  },

  subtitle: {
    fontSize: 15,
    color: '#555555',
    marginTop: 8,
    marginBottom: 20,
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },

  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 18,
  },

  notice: {
    backgroundColor: '#E5F0ED',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },

  noticeTitle: {
    fontWeight: 'bold',
    color: '#174C46',
    marginBottom: 5,
  },

  noticeText: {
    fontSize: 13,
    color: '#174C46',
    lineHeight: 20,
  },

  saveButton: {
    backgroundColor: '#174C46',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },

  cancelButton: {
    backgroundColor: '#777777',
    padding: 16,
    borderRadius: 8,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

});

export default EditProductScreen;