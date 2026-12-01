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

import colors from '../theme/colors';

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

        <Text style={styles.subtitle}>
          Producto no encontrado.
        </Text>

      </View>
    );

  }

  // 3. Comprobar stock bajo

  const stockBajo =
    producto.stock <= producto.stockMinimo;

  // 4. Registrar entradas y salidas

  function manejarMovimiento(tipo) {

    const cantidadNumero = Number(cantidad);

    // Validar cantidad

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

    // Evitar existencias negativas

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

  // 5. Abrir pantalla de edición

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
      showsVerticalScrollIndicator={false}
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

          <Text style={styles.subtitle}>
            Este producto no tiene una imagen
          </Text>

        </View>

      )}

      {/* Nombre y categoría */}

      <Text style={styles.category}>
        {producto.categoria}
      </Text>

      <Text style={styles.title}>
        {producto.nombre}
      </Text>

      {/* Información del producto */}

      <Text style={styles.sectionTitle}>
        Información general
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Código de barras
        </Text>

        <Text style={styles.value}>
          {producto.codigoBarras}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>
          Precio unitario
        </Text>

        <Text style={styles.price}>
          {producto.precio.toLocaleString('es-PY')} Gs.
        </Text>

        <View style={styles.divider} />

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

        <Text style={[
          styles.stockLabel,
          stockBajo && styles.warning
        ]}>
          EXISTENCIAS ACTUALES
        </Text>

        <Text style={[
          styles.stockNumber,
          stockBajo && styles.warning
        ]}>
          {producto.stock}
        </Text>

        <Text style={styles.subtitle}>
          Unidades disponibles
        </Text>

        {stockBajo && (

          <Text style={styles.stockWarning}>
            ¡Alerta de stock bajo!
          </Text>

        )}

      </View>

      {/* Registrar movimiento */}

      <Text style={styles.sectionTitle}>
        Registrar movimiento
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Cantidad de unidades
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Ingresar cantidad"
          placeholderTextColor={colors.textSecondary}
          selectionColor={colors.accent}
          value={cantidad}
          onChangeText={setCantidad}
          keyboardType="numeric"
        />

        <View style={styles.buttonRow}>

          <Pressable
            style={styles.entryButton}
            onPress={() => manejarMovimiento('entrada')}
          >

            <Text style={styles.entryText}>
              + Entrada
            </Text>

          </Pressable>

          <Pressable
            style={styles.exitButton}
            onPress={() => manejarMovimiento('salida')}
          >

            <Text style={styles.exitText}>
              - Salida
            </Text>

          </Pressable>

        </View>

        <Text style={styles.helpText}>
          Los movimientos se registran automáticamente
          en el historial del inventario.
        </Text>

      </View>

      {/* Administración del producto */}

      <Text style={styles.sectionTitle}>
        Administrar producto
      </Text>

      <Pressable
        style={styles.editButton}
        onPress={editarProducto}
      >

        <Text style={styles.buttonText}>
          Editar producto
        </Text>

      </Pressable>

      <Pressable
        style={styles.deleteButton}
        onPress={eliminarProducto}
      >

        <Text style={styles.deleteText}>
          Eliminar producto
        </Text>

      </Pressable>

    </ScrollView>
  );
};

// 8. Estilos del diseño oscuro

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 18,
    backgroundColor: colors.background,
  },

  image: {
    width: '100%',
    height: 230,
    backgroundColor: '#E2E8F0',
    borderRadius: 14,
    marginBottom: 20,
  },

  imagePlaceholder: {
    height: 150,
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    padding: 15,
  },

  placeholderText: {
    color: colors.accent,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 25,
  },

  category: {
    fontSize: 14,
    color: colors.accent,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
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
    padding: 18,
    marginBottom: 24,
  },

  label: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 6,
  },

  value: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
  },

  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.accent,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 15,
  },

  stockCard: {
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primary,
    padding: 22,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 25,
  },

  lowStockCard: {
    backgroundColor: colors.warningBackground,
    borderColor: colors.warning,
  },

  stockLabel: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  stockNumber: {
    color: colors.text,
    fontSize: 48,
    fontWeight: 'bold',
    marginVertical: 10,
  },

  warning: {
    color: colors.warning,
  },

  stockWarning: {
    color: colors.warning,
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 15,
  },

  input: {
    backgroundColor: colors.input,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 14,
    marginBottom: 15,
    fontSize: 16,
    color: colors.text,
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },

  entryButton: {
    flex: 1,
    backgroundColor: '#064E3B',
    borderWidth: 1,
    borderColor: colors.success,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  entryText: {
    color: colors.success,
    fontSize: 15,
    fontWeight: 'bold',
  },

  exitButton: {
    flex: 1,
    backgroundColor: colors.warningBackground,
    borderWidth: 1,
    borderColor: colors.warning,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  exitText: {
    color: colors.warning,
    fontSize: 15,
    fontWeight: 'bold',
  },

  helpText: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 18,
  },

  editButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },

  deleteButton: {
    backgroundColor: colors.dangerBackground,
    borderWidth: 1,
    borderColor: colors.danger,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },

  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },

  deleteText: {
    color: colors.danger,
    fontSize: 16,
    fontWeight: 'bold',
  },

});

export default ProductDetailScreen;