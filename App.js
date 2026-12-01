import React, { useState } from 'react';

import { NavigationContainer }
  from '@react-navigation/native';

import { createBottomTabNavigator }
  from '@react-navigation/bottom-tabs';

import { createNativeStackNavigator }
  from '@react-navigation/native-stack';

// 1. Importar las pantallas

import HomeScreen from './screens/HomeScreen';
import AddProductScreen from './screens/AddProductScreen';
import ProductsScreen from './screens/ProductsScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import MovementsScreen from './screens/MovementsScreen';

// 2. Crear los navegadores

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// 3. Navegación Stack dentro de Productos

function ProductStack({ productos, onDelete }) {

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
          />
        )}
      </Stack.Screen>

    </Stack.Navigator>
  );
}

// 4. Componente principal

export default function App() {

  // Estado compartido entre las pantallas

  const [productos, setProductos] = useState([]);

  // Función para agregar productos

  function agregarProducto(nuevoProducto) {

    setProductos(anterior => [
      ...anterior,
      nuevoProducto
    ]);

  }

  // Función para eliminar productos

  function eliminarProducto(id) {

    setProductos(anterior =>
      anterior.filter(p => p.id !== id)
    );

  }

  // 5. Navegación principal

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
            />
          )}
        </Tab.Screen>

        <Tab.Screen
          name="Historial"
          component={MovementsScreen}
        />

      </Tab.Navigator>

    </NavigationContainer>
  );
}