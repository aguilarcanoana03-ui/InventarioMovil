import React, { useState, useRef } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
  Image,
  Modal,
  Keyboard,
} from 'react-native';

import {
  CameraView,
  useCameraPermissions,
} from 'expo-camera';

import { File, Paths } from 'expo-file-system';

const AddProductScreen = ({ productos, onAdd }) => {

  // 1. Estados del formulario

  const [nombre, setNombre] = useState('');
  const [codigoBarras, setCodigoBarras] = useState('');
  const [categoria, setCategoria] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [stockMinimo, setStockMinimo] = useState('5');

  // 2. NUEVO: estados de la cámara

  const [imagen, setImagen] = useState(null);
  const [modoCamara, setModoCamara] = useState(null);
  const [camaraLista, setCamaraLista] = useState(false);
  const [capturando, setCapturando] = useState(false);
  const [guardando, setGuardando] = useState(false);

  const [permission, requestPermission] =
    useCameraPermissions();

  const cameraRef = useRef(null);
  const escaneadoRef = useRef(false);

  // 3. NUEVO: abrir la cámara

  async function abrirCamara(modo) {

    try {

      let permiso = permission;

      if (!permiso?.granted) {
        permiso = await requestPermission();
      }

      if (!permiso.granted) {

        Alert.alert(
          'Permiso necesario',
          'Debés permitir el acceso a la cámara.'
        );

        return;
      }

      Keyboard.dismiss();

      escaneadoRef.current = false;

      setCamaraLista(false);
      setModoCamara(modo);

    } catch (error) {

      Alert.alert(
        'Error',
        'No se pudo abrir la cámara.'
      );

    }
  }

  // 4. NUEVO: cerrar la cámara

  function cerrarCamara() {

    setModoCamara(null);
    setCamaraLista(false);

  }

  // 5. NUEVO: tomar fotografía

  async function tomarFoto() {

    if (
      !cameraRef.current ||
      !camaraLista ||
      capturando
    ) {
      return;
    }

    setCapturando(true);

    try {

      const foto =
        await cameraRef.current.takePictureAsync({
          quality: 0.6,
        });

      if (foto?.uri) {

        setImagen(foto.uri);
        cerrarCamara();

      }

    } catch (error) {

      Alert.alert(
        'Error',
        'No se pudo tomar la fotografía.'
      );

    } finally {

      setCapturando(false);

    }
  }

  // 6. NUEVO: detectar código de barras

  function escanearCodigo({ data }) {

    // Evitar lecturas repetidas

    if (escaneadoRef.current) {
      return;
    }

    escaneadoRef.current = true;

    setCodigoBarras(data);

    cerrarCamara();

  }

  // 7. Registrar producto

  async function guardarProducto() {

    if (guardando) {
      return;
    }

    // Validar campos vacíos

    if (
      !nombre.trim() ||
      !codigoBarras.trim() ||
      !categoria.trim() ||
      !precio.trim() ||
      !stock.trim() ||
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
    const stockNumero = Number(stock);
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

    // Validar existencias

    if (
      !Number.isInteger(stockNumero) ||
      stockNumero < 0 ||
      !Number.isInteger(minimoNumero) ||
      minimoNumero < 0
    ) {

      Alert.alert(
        'Stock incorrecto',
        'Ingresá cantidades enteras no negativas.'
      );

      return;
    }

    // Evitar códigos de barras duplicados

    const codigoExiste = productos.some(
      p => p.codigoBarras === codigoBarras.trim()
    );

    if (codigoExiste) {

      Alert.alert(
        'Producto duplicado',
        'Este código de barras ya está registrado.'
      );

      return;
    }

    setGuardando(true);

    try {

      const id = Date.now().toString();

      let imagenGuardada = null;

      // NUEVO: guardar fotografía permanentemente

      if (imagen) {

        const archivoOrigen = new File(imagen);

        const archivoDestino = new File(
          Paths.document,
          `producto_${id}.jpg`
        );

        await archivoOrigen.copy(archivoDestino);

        imagenGuardada = archivoDestino.uri;

      }

      // Crear el producto

      const nuevoProducto = {
        id: id,
        nombre: nombre.trim(),
        codigoBarras: codigoBarras.trim(),
        categoria: categoria.trim(),
        precio: precioNumero,
        stock: stockNumero,
        stockMinimo: minimoNumero,
        imagen: imagenGuardada,
      };

      // Enviar producto a App.js

      onAdd(nuevoProducto);

      // Limpiar formulario

      setNombre('');
      setCodigoBarras('');
      setCategoria('');
      setPrecio('');
      setStock('');
      setStockMinimo('5');
      setImagen(null);

      Keyboard.dismiss();

      Alert.alert(
        'Registro exitoso',
        'El producto fue registrado correctamente.'
      );

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Error',
        'No se pudo guardar el producto o su fotografía.'
      );

    } finally {

      setGuardando(false);

    }
  }

  // 8. Interfaz del formulario

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >

      <Text style={styles.title}>
        Registrar producto
      </Text>

      <Text style={styles.subtitle}>
        Completá los datos del producto.
      </Text>

      {/* Fotografía del producto */}

      {imagen ? (

        <Image
          source={{ uri: imagen }}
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

      <Pressable
        style={styles.cameraButton}
        onPress={() => abrirCamara('foto')}
        disabled={guardando}
      >

        <Text style={styles.buttonText}>
          {imagen ? 'Cambiar fotografía' : 'Tomar fotografía'}
        </Text>

      </Pressable>

      {imagen && (

        <Pressable
          onPress={() => setImagen(null)}
          disabled={guardando}
        >

          <Text style={styles.removePhoto}>
            Quitar fotografía
          </Text>

        </Pressable>

      )}

      {/* Nombre */}

      <Text style={styles.label}>
        Nombre del producto
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ej. Mouse inalámbrico"
        value={nombre}
        onChangeText={setNombre}
      />

      {/* Código de barras */}

      <Text style={styles.label}>
        Código de barras
      </Text>

      <View style={styles.barcodeRow}>

        <TextInput
          style={[
            styles.input,
            styles.barcodeInput
          ]}
          placeholder="Ingresar código"
          value={codigoBarras}
          onChangeText={setCodigoBarras}
          autoCapitalize="none"
        />

        <Pressable
          style={styles.scanButton}
          onPress={() => abrirCamara('escaner')}
          disabled={guardando}
        >

          <Text style={styles.buttonText}>
            Escanear
          </Text>

        </Pressable>

      </View>

      {/* Categoría */}

      <Text style={styles.label}>
        Categoría
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ej. Electrónica"
        value={categoria}
        onChangeText={setCategoria}
      />

      {/* Precio */}

      <Text style={styles.label}>
        Precio unitario (Gs.)
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ej. 85000"
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
      />

      {/* Stock inicial */}

      <Text style={styles.label}>
        Stock inicial
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ej. 15"
        value={stock}
        onChangeText={setStock}
        keyboardType="numeric"
      />

      {/* Stock mínimo */}

      <Text style={styles.label}>
        Stock mínimo
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ej. 5"
        value={stockMinimo}
        onChangeText={setStockMinimo}
        keyboardType="numeric"
      />

      {/* Guardar producto */}

      <Pressable
        style={styles.saveButton}
        onPress={guardarProducto}
        disabled={guardando}
      >

        <Text style={styles.buttonText}>
          {guardando ? 'Guardando...' : 'Guardar producto'}
        </Text>

      </Pressable>

      {/* 9. Ventana de cámara */}

      <Modal
        visible={modoCamara !== null}
        animationType="slide"
        onRequestClose={() => {
          if (!capturando) {
            cerrarCamara();
          }
        }}
      >

        <View style={styles.cameraContainer}>

          <Text style={styles.cameraTitle}>
            {modoCamara === 'foto'
              ? 'Fotografiar producto'
              : 'Escanear código de barras'}
          </Text>

          {modoCamara !== null && (

            <CameraView

              ref={cameraRef}

              style={styles.camera}

              facing="back"

              onCameraReady={() =>
                setCamaraLista(true)
              }

              onMountError={() => {

                cerrarCamara();

                Alert.alert(
                  'Error',
                  'No se pudo iniciar la cámara.'
                );

              }}

              barcodeScannerSettings={{
                barcodeTypes: [
                  'ean13',
                  'ean8',
                  'upc_a',
                  'upc_e',
                  'code128',
                  'code39',
                ],
              }}

              onBarcodeScanned={
                modoCamara === 'escaner'
                  ? escanearCodigo
                  : undefined
              }

            />

          )}

          {modoCamara === 'foto' ? (

            <Pressable
              style={styles.captureButton}
              onPress={tomarFoto}
              disabled={!camaraLista || capturando}
            >

              <Text style={styles.buttonText}>
                {capturando
                  ? 'Capturando...'
                  : 'Tomar fotografía'}
              </Text>

            </Pressable>

          ) : (

            <Text style={styles.cameraInstructions}>
              Apuntá la cámara hacia el código de barras.
            </Text>

          )}

          <Pressable
            style={styles.cancelButton}
            onPress={cerrarCamara}
            disabled={capturando}
          >

            <Text style={styles.buttonText}>
              Cancelar
            </Text>

          </Pressable>

        </View>

      </Modal>

    </ScrollView>
  );
};

// 10. Estilos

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

  image: {
    width: '100%',
    height: 180,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    marginBottom: 10,
  },

  imagePlaceholder: {
    height: 130,
    backgroundColor: '#E5F0ED',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  placeholderText: {
    color: '#174C46',
    fontSize: 16,
  },

  cameraButton: {
    backgroundColor: '#174C46',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 18,
  },

  removePhoto: {
    color: '#C0392B',
    textAlign: 'center',
    marginBottom: 18,
  },

  barcodeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },

  barcodeInput: {
    flex: 1,
    marginBottom: 0,
  },

  scanButton: {
    backgroundColor: '#174C46',
    padding: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },

  saveButton: {
    backgroundColor: '#174C46',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 5,
  },

  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
    textAlign: 'center',
  },

  cameraContainer: {
    flex: 1,
    backgroundColor: '#111111',
    padding: 20,
    paddingTop: 45,
  },

  cameraTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  camera: {
    flex: 1,
  },

  cameraInstructions: {
    color: '#ffffff',
    textAlign: 'center',
    marginVertical: 20,
  },

  captureButton: {
    backgroundColor: '#174C46',
    borderRadius: 8,
    padding: 16,
    marginTop: 20,
  },

  cancelButton: {
    backgroundColor: '#555555',
    borderRadius: 8,
    padding: 16,
    marginTop: 12,
  },

});

export default AddProductScreen;