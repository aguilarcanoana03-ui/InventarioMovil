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

import colors from '../theme/colors';

const AddProductScreen = ({ productos, onAdd }) => {

  // 1. Estados del formulario

  const [nombre, setNombre] = useState('');
  const [codigoBarras, setCodigoBarras] = useState('');
  const [categoria, setCategoria] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [stockMinimo, setStockMinimo] = useState('5');

  // 2. Estados de la cámara

  const [imagen, setImagen] = useState(null);
  const [modoCamara, setModoCamara] = useState(null);
  const [camaraLista, setCamaraLista] = useState(false);
  const [capturando, setCapturando] = useState(false);
  const [guardando, setGuardando] = useState(false);

  const [permission, requestPermission] =
    useCameraPermissions();

  const cameraRef = useRef(null);
  const escaneadoRef = useRef(false);

  // 3. Abrir la cámara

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

  // 4. Cerrar la cámara

  function cerrarCamara() {

    setModoCamara(null);
    setCamaraLista(false);

  }

  // 5. Tomar fotografía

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

  // 6. Escanear código de barras

  function escanearCodigo({ data }) {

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

    // Evitar códigos duplicados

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

      // Guardar fotografía permanentemente

      if (imagen) {

        const archivoOrigen = new File(imagen);

        const archivoDestino = new File(
          Paths.document,
          `producto_${id}.jpg`
        );

        await archivoOrigen.copy(archivoDestino);

        imagenGuardada = archivoDestino.uri;

      }

      // Crear producto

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

  // 8. Interfaz

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >

      <Text style={styles.title}>
        Nuevo producto
      </Text>

      <Text style={styles.subtitle}>
        Agregá un producto a tu inventario
      </Text>

      {/* Sección de fotografía */}

      <Text style={styles.sectionTitle}>
        Fotografía del producto
      </Text>

      <View style={styles.photoCard}>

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

            <Text style={styles.photoDescription}>
              Agregá una imagen del producto
            </Text>

          </View>

        )}

        <Pressable
          style={styles.cameraButton}
          onPress={() => abrirCamara('foto')}
          disabled={guardando}
        >

          <Text style={styles.accentButtonText}>
            {imagen
              ? 'Cambiar fotografía'
              : '+ Tomar fotografía'}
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

      </View>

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
          placeholder="Ej. Mouse inalámbrico"
          placeholderTextColor={colors.textSecondary}
          selectionColor={colors.accent}
          value={nombre}
          onChangeText={setNombre}
        />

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
            placeholderTextColor={colors.textSecondary}
            selectionColor={colors.accent}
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

        <Text style={styles.label}>
          Categoría
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Ej. Electrónica"
          placeholderTextColor={colors.textSecondary}
          selectionColor={colors.accent}
          value={categoria}
          onChangeText={setCategoria}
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
          placeholder="Ej. 85000"
          placeholderTextColor={colors.textSecondary}
          selectionColor={colors.accent}
          value={precio}
          onChangeText={setPrecio}
          keyboardType="numeric"
        />

        <View style={styles.stockRow}>

          <View style={styles.stockField}>

            <Text style={styles.label}>
              Stock inicial
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Ej. 15"
              placeholderTextColor={colors.textSecondary}
              selectionColor={colors.accent}
              value={stock}
              onChangeText={setStock}
              keyboardType="numeric"
            />

          </View>

          <View style={styles.stockField}>

            <Text style={styles.label}>
              Stock mínimo
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Ej. 5"
              placeholderTextColor={colors.textSecondary}
              selectionColor={colors.accent}
              value={stockMinimo}
              onChangeText={setStockMinimo}
              keyboardType="numeric"
            />

          </View>

        </View>

        <Text style={styles.helpText}>
          Se generará una alerta cuando las existencias
          alcancen el stock mínimo o sean inferiores.
        </Text>

      </View>

      {/* Guardar producto */}

      <Pressable
        style={[
          styles.saveButton,
          guardando && styles.disabledButton
        ]}
        onPress={guardarProducto}
        disabled={guardando}
      >

        <Text style={styles.buttonText}>
          {guardando
            ? 'Guardando...'
            : 'Guardar producto'}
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
              style={[
                styles.captureButton,
                (!camaraLista || capturando)
                  && styles.disabledButton
              ]}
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

  photoCard: {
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

  image: {
    width: '100%',
    height: 190,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    marginBottom: 12,
  },

  imagePlaceholder: {
    height: 130,
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  placeholderText: {
    color: colors.accent,
    fontSize: 17,
    fontWeight: 'bold',
  },

  photoDescription: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 8,
  },

  cameraButton: {
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primary,
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },

  accentButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.accent,
  },

  removePhoto: {
    color: colors.danger,
    textAlign: 'center',
    marginTop: 15,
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
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 10,
    justifyContent: 'center',
  },

  stockRow: {
    flexDirection: 'row',
    gap: 12,
  },

  stockField: {
    flex: 1,
  },

  helpText: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 18,
  },

  saveButton: {
    backgroundColor: colors.primary,
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },

  disabledButton: {
    opacity: 0.5,
  },

  buttonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 15,
    textAlign: 'center',
  },

  cameraContainer: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
    paddingTop: 45,
  },

  cameraTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  camera: {
    flex: 1,
  },

  cameraInstructions: {
    color: colors.accent,
    textAlign: 'center',
    marginVertical: 20,
  },

  captureButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    padding: 16,
    marginTop: 20,
  },

  cancelButton: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 16,
    marginTop: 12,
  },

});

export default AddProductScreen;