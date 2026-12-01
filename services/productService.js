import {
  API_BASE_URL,
  PRODUCT_LIST_LIMIT,
  CATEGORIAS_TECNOLOGICAS,
} from '../constants/api';


// 1. Obtener la lista de productos tecnológicos

export async function getProductList() {

  const response = await fetch(
    `${API_BASE_URL}/products?limit=${PRODUCT_LIST_LIMIT}`
  );

  // Comprobar respuesta HTTP

  if (!response.ok) {

    throw new Error(
      `Error HTTP ${response.status}`
    );

  }

  // Convertir respuesta a JSON

  const json = await response.json();

  // Filtrar productos tecnológicos

  const productosTecnologicos =
    (json.products || []).filter(p =>

      CATEGORIAS_TECNOLOGICAS.includes(p.category)

    );

  return productosTecnologicos;

}


// 2. Obtener el detalle de un producto

export async function getProductDetail(id) {

  const response = await fetch(
    `${API_BASE_URL}/products/${encodeURIComponent(id)}`
  );

  // Comprobar respuesta HTTP

  if (!response.ok) {

    throw new Error(
      `Error HTTP ${response.status}`
    );

  }

  // Devolver los datos del producto

  return await response.json();

}