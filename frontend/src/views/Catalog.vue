<!-- src/views/Catalog.vue -->
<script setup lang="ts">
import { ref, onMounted, type Ref } from "vue";
import { productAPI } from "../services/api/product.api";
import ProductCard from "../components/ProductCard.vue";
import { useAlert } from "../composables/useAlert";
import type { Product } from "../types/product.types";

// State with types
const products: Ref<Product[]> = ref([]);
const loading: Ref<boolean> = ref(true);
const error: Ref<string> = ref("");

// Use alert composable
const { showToast } = useAlert();

// Fetch products
const fetchProducts = async (): Promise<void> => {
  loading.value = true;
  error.value = "";

  try {
    const result = await productAPI.getAllProducts();
    products.value = result.data;
  } catch (err) {
    error.value = "Failed to load products. Please try again.";
    console.error("Error fetching products:", err);
  } finally {
    loading.value = false;
  }
};

// Add to cart handler
const handleAddToCart = (product: Product): void => {
  // Get existing cart from localStorage
  const cartData: string | null = localStorage.getItem("cart");
  const cart: any[] = cartData ? JSON.parse(cartData) : [];

  // Check if product already in cart
  const existingItemIndex: number = cart.findIndex(
    (item: any) => item.product._id === product._id
  );

  if (existingItemIndex > -1) {
    // Increase quantity
    cart[existingItemIndex].quantity += 1;
  } else {
    // Add new item
    cart.push({
      product: product,
      quantity: 1,
      price: product.price,
    });
  }

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  // Dispatch event to update cart badge
  window.dispatchEvent(new Event("cart-updated"));

  // Show toast notification
  showToast(`${product.name} added to cart!`, "success");
};

// Load products on mount
onMounted(() => {
  fetchProducts();
});
</script>

<template>
  <div class="catalog-container">
    <div class="catalog-header">
      <h1>Product Catalog</h1>
      <p class="subtitle">Browse our collection of products</p>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading-container">
      <div class="spinner"></div>
      <p>Loading products...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error-container">
      <p class="error-message">{{ error }}</p>
      <button @click="fetchProducts" class="btn-retry">Try Again</button>
    </div>

    <!-- Empty State -->
    <div v-else-if="products.length === 0" class="empty-container">
      <div class="empty-icon">📦</div>
      <h2>No Products Yet</h2>
      <p>Start by adding your first product!</p>
      <router-link to="/add-product" class="btn-add">Add Product</router-link>
    </div>

    <!-- Products Grid -->
    <div v-else class="products-grid">
      <ProductCard
        v-for="product in products"
        :key="product._id"
        :product="product"
        @add-to-cart="handleAddToCart"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.catalog-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.catalog-header {
  text-align: center;
  margin-bottom: 3rem;

  h1 {
    margin: 0 0 0.5rem 0;
    color: #2c3e50;
    font-size: 2.5rem;
  }

  .subtitle {
    margin: 0;
    color: #666;
    font-size: 1.1rem;
  }
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 0;

  .spinner {
    width: 50px;
    height: 50px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #42b983;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  p {
    margin-top: 1rem;
    color: #666;
    font-size: 1.1rem;
  }
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.error-container {
  text-align: center;
  padding: 4rem 2rem;

  .error-message {
    color: #e74c3c;
    font-size: 1.1rem;
    margin-bottom: 1.5rem;
  }

  .btn-retry {
    padding: 0.75rem 2rem;
    background-color: #42b983;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
      background-color: #359268;
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(66, 185, 131, 0.3);
    }
  }
}

.empty-container {
  text-align: center;
  padding: 4rem 2rem;

  .empty-icon {
    font-size: 5rem;
    margin-bottom: 1rem;
  }

  h2 {
    margin: 0 0 0.5rem 0;
    color: #2c3e50;
    font-size: 1.75rem;
  }

  p {
    margin: 0 0 2rem 0;
    color: #666;
    font-size: 1.1rem;
  }

  .btn-add {
    display: inline-block;
    padding: 0.75rem 2rem;
    background-color: #42b983;
    color: white;
    text-decoration: none;
    border-radius: 4px;
    font-weight: 600;
    transition: all 0.3s;

    &:hover {
      background-color: #359268;
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(66, 185, 131, 0.3);
    }
  }
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}

@media (max-width: 768px) {
  .catalog-container {
    padding: 1rem;
  }

  .catalog-header {
    margin-bottom: 2rem;

    h1 {
      font-size: 2rem;
    }

    .subtitle {
      font-size: 1rem;
    }
  }
}
</style>
