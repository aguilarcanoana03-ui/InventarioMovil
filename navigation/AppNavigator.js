import React from 'react';

import { Ionicons } from '@react-native-vector-icons/ionicons';

import { createBottomTabNavigator }
  from '@react-navigation/bottom-tabs';

import { createNativeStackNavigator }
  from '@react-navigation/native-stack';

import colors from '../theme/colors';

// Importar el contexto

import { useInventario } from '../context/InventarioContext';

// Importar las pantallas

import HomeScreen from '../screens/HomeScreen';
import AddProductScreen from '../screens/AddProductScreen';
import ProductsScreen from '../screens/ProductsScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import MovementsScreen from '../screens/MovementsScreen';
import CatalogScreen from '../screens/CatalogScreen';
import CatalogDetailScreen from '../screens/CatalogDetailScreen';
import EditProductScreen from '../screens/EditProductScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();


// 1. Estilos de los encabezados

const opcionesEncabezado = {

  headerStyle: {
    backgroundColor: colors.card,
  },

  headerTintColor: colors.accent,

  headerTitleStyle: {
    fontWeight: 'bold',
  },

};


// 2. Navegación Stack de productos

function ProductStack() {

  // Obtener datos y funciones del contexto

  const {
    productos,
    eliminarProducto,
    registrarMovimiento,
    editarProducto,
  } = useInventario();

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
            onDelete={eliminarProducto}
            onMove={registrarMovimiento}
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
            onEdit={editarProducto}
          />
        )}

      </Stack.Screen>

    </Stack.Navigator>
  );
}


// 3. Navegación Stack del catálogo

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


// 4. Seleccionar los iconos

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


// 5. Navegación principal

export default function AppNavigator() {

  // Obtener datos y funciones del contexto

  const {
    productos,
    movimientos,
    agregarProducto,
  } = useInventario();

  return (

    <Tab.Navigator

      screenOptions={({ route }) => ({

        ...opcionesEncabezado,

        // Iconos de navegación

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
        component={ProductStack}
        options={{ headerShown: false }}
      />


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

  );

}