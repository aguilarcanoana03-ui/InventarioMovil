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

import colors from '../theme/colors';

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

  // 2. Cargar los datos actuales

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
        <Text style={styles.subtitle}>
          Producto no encontrado.
        </Text>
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

    // Evitar códigos de barras duplicados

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

    // Enviar cambios a App.js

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
      showsVerticalScrollIndicator={false}
    >

      <Text style={styles.title}>
        Editar producto
      </Text>

      <Text style={styles.subtitle}>
        Actualizá la información de tu inventario.
      </Text>

      {/* Información general */}

      <Text style={styles.sectionTitle}>
        Información general
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Nombre del producto
        </Text>

        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          selectionColor={colors.accent}
        />

        <Text style={styles.label}>
          Código de barras
        </Text>

        <TextInput
          style={styles.input}
          value={codigoBarras}
          onChangeText={setCodigoBarras}
          selectionColor={colors.accent}
          autoCapitalize="none"
        />

        <Text style={styles.label}>
          Categoría
        </Text>

        <TextInput
          style={styles.input}
          value={categoria}
          onChangeText={setCategoria}
          selectionColor={colors.accent}
        />

      </View>

      {/* Precio y existencias */}

      <Text style={styles.sectionTitle}>
        Precio y existencias
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Precio unitario (Gs.)
        </Text>

        <TextInput
          style={styles.input}
          value={precio}
          onChangeText={setPrecio}
          selectionColor={colors.accent}
          keyboardType="numeric"
        />

        <Text style={styles.label}>
          Stock mínimo
        </Text>

        <TextInput
          style={styles.input}
          value={stockMinimo}
          onChangeText={setStockMinimo}
          selectionColor={colors.accent}
          keyboardType="numeric"
        />

      </View>

      {/* Información del stock actual */}

      <View style={styles.notice}>

        <Text style={styles.noticeLabel}>
          EXISTENCIAS ACTUALES
        </Text>

        <Text style={styles.stockNumber}>
          {producto.stock}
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

        <Text style={styles.cancelText}>
          Cancelar
        </Text>

      </Pressable>

    </ScrollView>
  );
};

// 5. Estilos del diseño oscuro

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 18,
    backgroundColor: colors.background,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },

  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 15,
    marginBottom: 24,
  },

  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 8,
  },

  input: {
    backgroundColor: colors.input,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 13,
    fontSize: 15,
    color: colors.text,
    marginBottom: 18,
  },

  notice: {
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primary,
    padding: 20,
    borderRadius: 14,
    marginBottom: 24,
  },

  noticeLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.accent,
    letterSpacing: 1,
  },

  stockNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.text,
    marginVertical: 10,
  },

  noticeText: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 20,
  },

  saveButton: {
    backgroundColor: colors.primary,
    padding: 17,
    borderRadius: 12,
    marginBottom: 12,
  },

  cancelButton: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 17,
    borderRadius: 12,
    marginBottom: 20,
  },

  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  cancelText: {
    color: colors.textSecondary,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

});

export default EditProductScreen;