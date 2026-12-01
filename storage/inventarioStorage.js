import AsyncStorage from '@react-native-async-storage/async-storage';

// 1. Clave de almacenamiento

const STORAGE_KEY = '@inventario';


// 2. Recuperar el inventario guardado

export async function cargarInventario() {

  const datos = await AsyncStorage.getItem(
    STORAGE_KEY
  );

  // Si todavía no existen datos guardados

  if (datos === null) {

    return {
      productos: [],
      movimientos: [],
    };

  }

  // Convertir JSON a un objeto

  const inventario = JSON.parse(datos);

  // Validar la estructura de los datos

  if (
    !inventario ||
    !Array.isArray(inventario.productos) ||
    !Array.isArray(inventario.movimientos)
  ) {

    throw new Error('Inventario inválido');

  }

  return inventario;

}


// 3. Guardar el inventario

export async function guardarInventario(inventario) {

  // Convertir el objeto a texto JSON

  const datos = JSON.stringify(inventario);

  // Guardar en el almacenamiento local

  await AsyncStorage.setItem(
    STORAGE_KEY,
    datos
  );

}