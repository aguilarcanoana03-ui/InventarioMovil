import React, { useState, useEffect } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  View,
  Text,
  ActivityIndicator,
  Alert,
  StatusBar,
} from 'react-native';

import { Ionicons } from '@react-native-vector-icons/ionicons';

import {
  NavigationContainer,
  DarkTheme,
} from '@react-navigation/native';

import { createBottomTabNavigator }
  from '@react-navigation/bottom-tabs';

import { createNativeStackNavigator }
  from '@react-navigation/native-stack';

import colors from './theme/colors';

// Importar las pantallas

import HomeScreen from './screens/HomeScreen';
import AddProductScreen from './screens/AddProductScreen';
import ProductsScreen from './screens/ProductsScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import MovementsScreen from './screens/MovementsScreen';
import CatalogScreen from './screens/CatalogScreen';
import CatalogDetailScreen from './screens/CatalogDetailScreen';
import EditProductScreen from './screens/EditProductScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();


// 1. NUEVO: tema oscuro de navegación

const temaOscuro = {

  ...DarkTheme,

  colors: {

    ...DarkTheme.colors,

    primary: colors.accent,
    background: colors.background,
    card: colors.card,
    text: colors.text,
    border: colors.border,
    notification: colors.danger,

  },

};


// 2. NUEVO: estilo de los encabezados

const opcionesEncabezado = {

  headerStyle: {
    backgroundColor: colors.card,
  },

  headerTintColor: colors.accent,

  headerTitleStyle: {
    fontWeight: 'bold',
  },

};


// 3. Navegación Stack de productos

function ProductStack({
  productos,
  onDelete,
  onMove,
  onEdit,
}) {

  return (
    <Stack.Navigator
      screenOptions={opcionesEncabezado}
    >

      <Stack.Screen
        name="ProductList"
        options={{ title: 'Productos' }}
      >

        {(props) => (
          <ProductsScreen
            {...props}
            productos={productos}
          />
        )}

      </Stack.Screen>

      <Stack.Screen
        name="ProductDetail"
        options={{ title: 'Detalle del producto' }}
      >

        {(props) => (
          <ProductDetailScreen
            {...props}
            productos={productos}
            onDelete={onDelete}
            onMove={onMove}
          />
        )}

      </Stack.Screen>

      <Stack.Screen
        name="EditProduct"
        options={{ title: 'Editar producto' }}
      >

        {(props) => (
          <EditProductScreen
            {...props}
            productos={productos}
            onEdit={onEdit}
          />
        )}

      </Stack.Screen>

    </Stack.Navigator>
  );
}


// 4. Navegación Stack del catálogo

function CatalogStack() {

  return (
    <Stack.Navigator
      screenOptions={opcionesEncabezado}
    >

      <Stack.Screen
        name="CatalogList"
        component={CatalogScreen}
        options={{ title: 'Catálogo tecnológico' }}
      />

      <Stack.Screen
        name="CatalogDetail"
        component={CatalogDetailScreen}
        options={{ title: 'Detalle del catálogo' }}
      />

    </Stack.Navigator>
  );
}


// 5. NUEVO: seleccionar los iconos

function obtenerIcono(nombre, focused) {

  switch (nombre) {

    case 'Inicio':
      return focused
        ? 'home'
        : 'home-outline';

    case 'Registrar':
      return focused
        ? 'add-circle'
        : 'add-circle-outline';

    case 'Productos':
      return focused
        ? 'cube'
        : 'cube-outline';

    case 'Historial':
      return focused
        ? 'time'
        : 'time-outline';

    case 'Catálogo':
      return focused
        ? 'globe'
        : 'globe-outline';

    default:
      return 'ellipse-outline';

  }

}


// 6. Componente principal

export default function App() {

  // Estado compartido del inventario

  const [inventario, setInventario] = useState({
    productos: [],
    movimientos: [],
  });

  const [datosCargados, setDatosCargados] =
    useState(false);

  const [errorCarga, setErrorCarga] =
    useState('');

  const { productos, movimientos } = inventario;


  // 7. Recuperar los datos guardados

  useEffect(() => {

    async function cargarInventario() {

      try {

        const datos = await AsyncStorage.getItem(
          '@inventario'
        );

        if (datos !== null) {

          const datosGuardados = JSON.parse(datos);

          // Validar la estructura del inventario

          if (
            !datosGuardados ||
            !Array.isArray(datosGuardados.productos) ||
            !Array.isArray(datosGuardados.movimientos)
          ) {

            throw new Error('Inventario inválido');

          }

          setInventario(datosGuardados);

        }

        setDatosCargados(true);

      } catch (error) {

        console.log('Error al cargar:', error);

        setErrorCarga(
          'No se pudo recuperar el inventario. Reiniciá la aplicación.'
        );

      }

    }

    cargarInventario();

  }, []);


  // 8. Guardar automáticamente

  useEffect(() => {

    // Evitar sobrescribir los datos antes de cargarlos

    if (!datosCargados) {
      return;
    }

    async function guardarInventario() {

      try {

        await AsyncStorage.setItem(
          '@inventario',
          JSON.stringify(inventario)
        );

      } catch (error) {

        console.log('Error al guardar:', error);

        Alert.alert(
          'Error',
          'No se pudo guardar el inventario.'
        );

      }

    }

    guardarInventario();

  }, [inventario, datosCargados]);


  // 9. Agregar productos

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


  // 10. Eliminar productos

  function eliminarProducto(id) {

    setInventario(anterior => ({

      ...anterior,

      productos: anterior.productos.filter(
        p => p.id !== id
      ),

    }));

  }


  // 11. Editar productos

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


  // 12. Registrar entradas y salidas

  function registrarMovimiento(id, tipo, cantidad) {

    // Validar cantidad y tipo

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

      // Buscar producto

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

      // Crear movimiento

      const nuevoMovimiento = {

        id: movimientoId,
        productoId: id,
        nombreProducto: producto.nombre,
        tipo: tipo,
        cantidad: cantidad,
        fecha: fecha,
        motivo: 'Movimiento manual',

      };

      // Actualizar inventario e historial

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


  // 13. Pantalla de carga

  if (!datosCargados) {

    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: colors.background,
      }}>

        <StatusBar barStyle="light-content" />

        {errorCarga ? (

          <Text style={{
            color: colors.danger,
            textAlign: 'center',
          }}>
            {errorCarga}
          </Text>

        ) : (

          <>

            <ActivityIndicator
              size="large"
              color={colors.accent}
            />

            <Text style={{
              color: colors.text,
              marginTop: 15,
            }}>
              Cargando inventario...
            </Text>

          </>

        )}

      </View>
    );

  }


  // 14. Navegación principal

  return (
    <NavigationContainer theme={temaOscuro}>

      {/* NUEVO: barra de estado con texto blanco */}

      <StatusBar barStyle="light-content" />

      <Tab.Navigator

        screenOptions={({ route }) => ({

          ...opcionesEncabezado,

          // Iconos personalizados

          tabBarIcon: ({ focused, color, size }) => (

            <Ionicons
              name={obtenerIcono(route.name, focused)}
              size={size}
              color={color}
            />

          ),

          // Colores de las pestañas

          tabBarActiveTintColor: colors.accent,

          tabBarInactiveTintColor:
            colors.textSecondary,

          // Diseño de la barra inferior

          tabBarStyle: {

            backgroundColor: colors.card,
            borderTopColor: colors.border,
            borderTopWidth: 1,
            paddingTop: 5,

          },

          tabBarLabelStyle: {

            fontSize: 11,
            fontWeight: '500',

          },

          tabBarHideOnKeyboard: true,

        })}

      >

        <Tab.Screen name="Inicio">

          {(props) => (
            <HomeScreen
              {...props}
              productos={productos}
            />
          )}

        </Tab.Screen>


        <Tab.Screen name="Registrar">

          {(props) => (
            <AddProductScreen
              {...props}
              productos={productos}
              onAdd={agregarProducto}
            />
          )}

        </Tab.Screen>


        <Tab.Screen
          name="Productos"
          options={{ headerShown: false }}
        >

          {() => (
            <ProductStack
              productos={productos}
              onDelete={eliminarProducto}
              onMove={registrarMovimiento}
              onEdit={editarProducto}
            />
          )}

        </Tab.Screen>


        <Tab.Screen name="Historial">

          {(props) => (
            <MovementsScreen
              {...props}
              movimientos={movimientos}
            />
          )}

        </Tab.Screen>


        <Tab.Screen
          name="Catálogo"
          component={CatalogStack}
          options={{ headerShown: false }}
        />

      </Tab.Navigator>

    </NavigationContainer>
  );
}