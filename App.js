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

export default function App() {

  // 1. Estados del formulario

  const [nombre, setNombre] = useState('');
  const [codigoBarras, setCodigoBarras] = useState('');
  const [categoria, setCategoria] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [stockMinimo, setStockMinimo] = useState('5');

  // Arreglo donde guardaremos los productos

  const [productos, setProductos] = useState([]);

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

  // 3. Función para registrar productos

  function guardarProducto() {

    if (!validar()) {
      Alert.alert(
        'Campos incompletos',
        'Completá todos los campos.'
      );
      return;
    }

    // Convertimos los textos en números

    const precioNumero = Number(precio);
    const stockNumero = Number(stock);
    const minimoNumero = Number(stockMinimo);

    // Validamos los valores numéricos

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

    // Verificamos que no se repita el código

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

    // Creamos un objeto con los datos

    const nuevoProducto = {
      id: Date.now().toString(),
      nombre: nombre.trim(),
      codigoBarras: codigoBarras.trim(),
      categoria: categoria.trim(),
      precio: precioNumero,
      stock: stockNumero,
      stockMinimo: minimoNumero,
    };

    // Agregamos el objeto al arreglo

    setProductos(anterior => [
      ...anterior,
      nuevoProducto
    ]);

    // Limpiamos el formulario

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

  // 4. Función para eliminar productos

  function eliminarProducto(id) {

    setProductos(anterior =>
      anterior.filter(p => p.id !== id)
    );

  }

  // 5. Interfaz de usuario

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        Inventario Móvil
      </Text>

      <Text style={styles.subtitle}>
        Registrar producto
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre del producto"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Código de barras"
        value={codigoBarras}
        onChangeText={setCodigoBarras}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Categoría"
        value={categoria}
        onChangeText={setCategoria}
      />

      <TextInput
        style={styles.input}
        placeholder="Precio en guaraníes"
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Stock inicial"
        value={stock}
        onChangeText={setStock}
        keyboardType="numeric"
      />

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

      <Text style={styles.subtitle}>
        Productos registrados ({productos.length})
      </Text>

      {productos.length === 0 && (
        <Text>No hay productos registrados.</Text>
      )}

      {productos.map(p => (

        <View key={p.id} style={styles.card}>

          <Text style={styles.productName}>
            {p.nombre}
          </Text>

          <Text>Código: {p.codigoBarras}</Text>
          <Text>Categoría: {p.categoria}</Text>
          <Text>Precio: {p.precio} Gs.</Text>
          <Text>Stock: {p.stock}</Text>

          <Pressable
            style={styles.deleteButton}
            onPress={() => eliminarProducto(p.id)}
          >
            <Text style={styles.buttonText}>
              Eliminar
            </Text>
          </Pressable>

        </View>

      ))}

    </ScrollView>
  );
}

// 6. Estilos de la aplicación

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 50,
    paddingBottom: 40,
    backgroundColor: '#f5f5f5',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#174C46',
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 15,
  },

  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#174C46',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },

  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  deleteButton: {
    backgroundColor: '#C0392B',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

});