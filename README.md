# Inventario Móvil

Aplicación móvil desarrollada con React Native y Expo
para la gestión de productos, existencias y movimientos
de inventario.

Proyecto integrador del curso de Desarrollo de
Aplicaciones Móviles con React Native.

## Objetivo

Facilitar la administración de inventarios mediante
una aplicación móvil que permita registrar productos,
controlar existencias y detectar necesidades de reposición.

## Funcionalidades

- Registro de productos.
- Consulta y búsqueda de productos.
- Edición y eliminación de productos.
- Registro de entradas y salidas.
- Historial de movimientos.
- Alertas de stock bajo.
- Cálculo del valor total del inventario.
- Captura de fotografías mediante la cámara.
- Escaneo de códigos de barras.
- Almacenamiento local de datos.
- Consulta de un catálogo tecnológico externo.
- Diseño oscuro con detalles azules y celestes.

## Tecnologías utilizadas

- JavaScript.
- React Native.
- Expo.
- React Navigation.
- React Context API.
- AsyncStorage.
- Expo Camera.
- Expo FileSystem.
- Ionicons.
- API REST DummyJSON.
- Git y GitHub.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/aguilarcanoana03-ui/InventarioMovil.git
```

Ingresar a la carpeta:

```bash
cd InventarioMovil
```

Instalar las dependencias:

```bash
npm install
```

Iniciar la aplicación:

```bash
npx expo start
```

Presionar `a` para ejecutar en un emulador Android
o escanear el código QR mediante Expo Go en un
dispositivo compatible.

## Estructura del proyecto

```text
InventarioMovil/
├── assets/
├── components/
│   └── ProductCard.js
├── constants/
│   └── api.js
├── context/
│   └── InventarioContext.js
├── navigation/
│   └── AppNavigator.js
├── screens/
│   ├── HomeScreen.js
│   ├── AddProductScreen.js
│   ├── ProductsScreen.js
│   ├── ProductDetailScreen.js
│   ├── EditProductScreen.js
│   ├── MovementsScreen.js
│   ├── CatalogScreen.js
│   └── CatalogDetailScreen.js
├── services/
│   └── productService.js
├── storage/
│   └── inventarioStorage.js
├── theme/
│   └── colors.js
├── App.js
├── app.json
├── package.json
└── README.md
```

## Arquitectura

- components/: componentes visuales reutilizables.
- constants/: configuración de la API.
- context/: estado compartido y lógica del inventario.
- navigation/: navegación mediante Tabs y Stack.
- screens/: pantallas de la aplicación.
- services/: comunicación con la API REST.
- storage/: persistencia de datos con AsyncStorage.
- theme/: paleta de colores de la aplicación.
- App.js: inicialización y conexión de los componentes.

## API REST

La aplicación utiliza la API pública DummyJSON:

https://dummyjson.com/

El catálogo externo muestra productos tecnológicos
de las siguientes categorías:

- Notebooks.
- Celulares.
- Tablets.
- Accesorios tecnológicos.

Se implementan estados de carga, manejo de errores
y reintento de consultas.

Los datos del catálogo son demostrativos e independientes
del inventario local.

## Persistencia de datos

Los productos y movimientos se almacenan localmente
mediante AsyncStorage.

Las fotografías se guardan en el almacenamiento
de archivos de la aplicación.

El inventario local puede utilizarse sin conexión
a Internet. El catálogo externo requiere conexión.

## Validaciones

- Campos obligatorios.
- Códigos de barras no duplicados.
- Precios válidos y no negativos.
- Existencias enteras y no negativas.
- Prevención de salidas superiores al stock disponible.
- Confirmación antes de eliminar productos.
- Solicitud de permisos para utilizar la cámara.

## Limitaciones

- Los datos se almacenan únicamente en el dispositivo.
- No dispone de autenticación de usuarios.
- No dispone de sincronización con un servidor.
- El catálogo externo contiene datos demostrativos.
- El escaneo de códigos de barras requiere pruebas
  adicionales en un dispositivo físico.

## Verificación técnica

Expo Doctor: 20 de 20 comprobaciones superadas.

npm audit reportó tres vulnerabilidades moderadas
en dependencias transitivas de Expo relacionadas
con minimatch.

Se mantienen las versiones actuales para evitar
cambios incompatibles en las dependencias.

## Autora

Ana Beatriz Aguilar Cano

Desarrollo de Aplicaciones Móviles con React Native.

CIT / KOICA
Facultad Politécnica - Universidad Nacional de Asunción.

2026