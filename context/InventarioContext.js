import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react';

import { Alert } from 'react-native';

import {
  cargarInventario,
  guardarInventario,
} from '../storage/inventarioStorage';


// 1. Crear el contexto

const InventarioContext = createContext(null);


// 2. Crear el proveedor del contexto

export function InventarioProvider({ children }) {

  // Estado compartido

  const [inventario, setInventario] = useState({
    productos: [],
    movimientos: [],
  });

  const [datosCargados, setDatosCargados] =
    useState(false);

  const [errorCarga, setErrorCarga] =
    useState('');

  const { productos, movimientos } = inventario;


  // 3. Recuperar los datos guardados

  useEffect(() => {

    async function recuperarDatos() {

      try {

        const datos = await cargarInventario();

        setInventario(datos);

        setDatosCargados(true);

      } catch (error) {

        console.log('Error al cargar:', error);

        setErrorCarga(
          'No se pudo recuperar el inventario. Reiniciá la aplicación.'
        );

      }

    }

    recuperarDatos();

  }, []);


  // 4. Guardar automáticamente

  useEffect(() => {

    // Evitar sobrescribir los datos antes de cargarlos

    if (!datosCargados) {
      return;
    }

    async function guardarDatos() {

      try {

        await guardarInventario(inventario);

      } catch (error) {

        console.log('Error al guardar:', error);

        Alert.alert(
          'Error',
          'No se pudo guardar el inventario.'
        );

      }

    }

    guardarDatos();

  }, [inventario, datosCargados]);


  // 5. Agregar productos

  function agregarProducto(nuevoProducto) {

    const movimientoInicial = {

      id: Date.now().toString(),
      productoId: nuevoProducto.id,
      nombreProducto: nuevoProducto.nombre,
      tipo: 'entrada',
      cantidad: nuevoProducto.stock,
      fecha: new Date().toISOString(),
      motivo: 'Stock inicial',

    };

    setInventario(anterior => ({

      productos: [
        ...anterior.productos,
        nuevoProducto
      ],

      movimientos: nuevoProducto.stock > 0
        ? [movimientoInicial, ...anterior.movimientos]
        : anterior.movimientos,

    }));

  }


  // 6. Eliminar productos

  function eliminarProducto(id) {

    setInventario(anterior => ({

      ...anterior,

      productos: anterior.productos.filter(
        p => p.id !== id
      ),

    }));

  }


  // 7. Editar productos

  function editarProducto(id, cambios) {

    setInventario(anterior => ({

      ...anterior,

      productos: anterior.productos.map(p =>

        p.id === id
          ? { ...p, ...cambios }
          : p

      ),

    }));

  }


  // 8. Registrar entradas y salidas

  function registrarMovimiento(id, tipo, cantidad) {

    // Validar cantidad y tipo de movimiento

    if (
      !Number.isInteger(cantidad) ||
      cantidad <= 0 ||
      (tipo !== 'entrada' && tipo !== 'salida')
    ) {
      return;
    }

    const movimientoId = Date.now().toString();

    const fecha = new Date().toISOString();

    setInventario(anterior => {

      // Buscar el producto seleccionado

      const producto = anterior.productos.find(
        p => p.id === id
      );

      if (!producto) {
        return anterior;
      }

      // Calcular las nuevas existencias

      let nuevoStock;

      if (tipo === 'entrada') {

        nuevoStock = producto.stock + cantidad;

      } else {

        nuevoStock = producto.stock - cantidad;

      }

      // Evitar existencias negativas

      if (nuevoStock < 0) {
        return anterior;
      }

      // Crear el movimiento

      const nuevoMovimiento = {

        id: movimientoId,
        productoId: id,
        nombreProducto: producto.nombre,
        tipo: tipo,
        cantidad: cantidad,
        fecha: fecha,
        motivo: 'Movimiento manual',

      };

      // Actualizar productos e historial

      return {

        productos: anterior.productos.map(p =>

          p.id === id
            ? { ...p, stock: nuevoStock }
            : p

        ),

        movimientos: [
          nuevoMovimiento,
          ...anterior.movimientos
        ],

      };

    });

  }


  // 9. Compartir los datos y funciones

  return (

    <InventarioContext.Provider

      value={{

        productos,
        movimientos,

        datosCargados,
        errorCarga,

        agregarProducto,
        eliminarProducto,
        editarProducto,
        registrarMovimiento,

      }}

    >

      {children}

    </InventarioContext.Provider>

  );

}


// 10. Hook para utilizar el contexto

export function useInventario() {

  const contexto = useContext(InventarioContext);

  if (!contexto) {

    throw new Error(
      'useInventario debe utilizarse dentro de InventarioProvider'
    );

  }

  return contexto;

}