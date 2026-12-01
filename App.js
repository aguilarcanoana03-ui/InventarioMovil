import React, { useState } from 'react';

import { NavigationContainer }
  from '@react-navigation/native';

import { createBottomTabNavigator }
  from '@react-navigation/bottom-tabs';

import { createNativeStackNavigator }
  from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import AddProductScreen from './screens/AddProductScreen';
import ProductsScreen from './screens/ProductsScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import MovementsScreen from './screens/MovementsScreen';
import CatalogScreen from './screens/CatalogScreen';
import CatalogDetailScreen from './screens/CatalogDetailScreen';
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// 1. Navegación Stack de productos

function ProductStack({
  productos,
  onDelete,
  onMove
}) {

  return (
    <Stack.Navigator>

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

    </Stack.Navigator>
  );
}

// 2. Componente principal
// Navegación Stack del catálogo externo

function CatalogStack() {

  return (
    <Stack.Navigator>

      <Stack.Screen
        name="CatalogList"
        component={CatalogScreen}
        options={{ title: 'Catálogo externo' }}
      />

      <Stack.Screen
        name="CatalogDetail"
        component={CatalogDetailScreen}
        options={{ title: 'Detalle del catálogo' }}
      />

    </Stack.Navigator>
  );
}
export default function App() {

  // Estado compartido del inventario

  const [inventario, setInventario] = useState({
    productos: [],
    movimientos: [],
  });

  const { productos, movimientos } = inventario;

  // 3. Agregar productos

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

  // 4. Eliminar productos

  function eliminarProducto(id) {

    setInventario(anterior => ({
      ...anterior,

      productos: anterior.productos.filter(
        p => p.id !== id
      ),
    }));
  }

  // 5. Registrar entradas y salidas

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

      // Buscar el producto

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

      // Actualizar el inventario y el historial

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
  // 6. Navegación principal

  return (
    <NavigationContainer>

      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#174C46',
          tabBarInactiveTintColor: '#777777',
        }}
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

        {/* Nueva pestaña del catálogo */}

        <Tab.Screen
          name="Catálogo"
          component={CatalogStack}
          options={{ headerShown: false }}
        />

      </Tab.Navigator>

    </NavigationContainer>
  );
}