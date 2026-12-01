
import axios from "axios";

const API_URL =
  "https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json";

const CART_KEY = "my-cart";

// 1. Get all products
export async function getAllProducts() {
  const response = await axios.get(API_URL);

  return Array.isArray(response.data) ? response.data : [];
}

// 2. Get one product by ID
export async function getProductData(id) {
  const products = await getAllProducts();

  return products.find(
    (product) => Number(product.id) === Number(id)
  );
}

// 3. Get products by multiple IDs (Cart)
export async function getProductByIds(ids) {
  const products = await getAllProducts();

  const productIds = ids.map(Number);

  return products.filter((product) =>
    productIds.includes(Number(product.id))
  );
}

// 4. Get product list with search, sorting and pagination
export async function getProductList(
  sortBy,
  search = "",
  page = 1,
  sortType = "asc"
) {
  const allProducts = await getAllProducts();

  let products = [...allProducts];

  // Search products by name
  if (search.trim()) {
    products = products.filter((product) =>
      product.name
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );
  }

  // Sort products by name
  if (sortBy === "name") {
    products.sort((a, b) => {
      return sortType === "desc"
        ? b.name.localeCompare(a.name)
        : a.name.localeCompare(b.name);
    });
  }

  // Sort products by price
  if (sortBy === "priceCents") {
    products.sort((a, b) => {
      return sortType === "desc"
        ? Number(b.priceCents) - Number(a.priceCents)
        : Number(a.priceCents) - Number(b.priceCents);
    });
  }

  // Pagination
  const limit = 10;

  const totalProducts = products.length;

  const lastPage = Math.max(
    1,
    Math.ceil(totalProducts / limit)
  );

  const currentPage = Math.min(
    Math.max(1, Number(page) || 1),
    lastPage
  );

  const start = (currentPage - 1) * limit;

  const paginatedProducts = products.slice(
    start,
    start + limit
  );

  return {
    data: paginatedProducts,
    meta: {
      last_page: lastPage,
      current_page: currentPage,
      total: totalProducts,
    },
  };
}

// 5. Save cart in localStorage
export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  return cart;
}

// 6. Get cart from localStorage
export function getCart() {
  try {
    const cart = localStorage.getItem(CART_KEY);

    return cart ? JSON.parse(cart) : {};
  } catch (error) {
    console.error("Error reading cart:", error);
    return {};
  }
}
