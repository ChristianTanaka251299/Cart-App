<script setup lang="ts">
import { RouterLink } from "vue-router";
import { ref, onMounted, onUnmounted, type Ref } from "vue";

// State with type
const cartItemCount: Ref<number> = ref(0);

// Get cart count from localStorage
const updateCartCount = (): void => {
  try {
    const cartData: string | null = localStorage.getItem("cart");
    const cart: any[] = cartData ? JSON.parse(cartData) : [];

    // Make sure cart is an array
    if (Array.isArray(cart)) {
      cartItemCount.value = cart.reduce((total: number, item: any) => {
        return total + (item.quantity || 0);
      }, 0);
    } else {
      cartItemCount.value = 0;
      localStorage.setItem("cart", JSON.stringify([]));
    }
  } catch (error) {
    console.error("Error parsing cart:", error);
    cartItemCount.value = 0;
    localStorage.setItem("cart", JSON.stringify([]));
  }
};

onMounted(() => {
  updateCartCount();

  window.addEventListener("cart-updated", updateCartCount);
});

onUnmounted(() => {
  window.removeEventListener("cart-updated", updateCartCount);
});
</script>

<template>
  <nav class="navbar">
    <div class="nav-container">
      <RouterLink to="/" class="logo"> Cart Project </RouterLink>

      <div class="nav-links">
        <RouterLink to="/" class="nav-link"> Catalog </RouterLink>
        <RouterLink to="/add-product" class="nav-link">
          Add Product
        </RouterLink>
        <RouterLink to="/cart" class="nav-link cart-link">
          Cart
          <span v-if="cartItemCount > 0" class="cart-badge">
            {{ cartItemCount }}
          </span>
        </RouterLink>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #2c3e50;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
  margin: 0;
  padding: 0;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  text-decoration: none;
  transition: color 0.3s;
}

.logo:hover {
  color: #42b983;
}

.nav-links {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-link {
  color: white;
  text-decoration: none;
  font-size: 1rem;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: all 0.3s;
  position: relative;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-link.router-link-active {
  background-color: #42b983;
  color: white;
}

.cart-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.cart-badge {
  background-color: #e74c3c;
  color: white;
  border-radius: 50%;
  padding: 0.2rem 0.5rem;
  font-size: 0.75rem;
  font-weight: bold;
  min-width: 20px;
  text-align: center;
}

@media (max-width: 768px) {
  .nav-container {
    padding: 1rem;
    flex-direction: column;
    gap: 1rem;
  }

  .nav-links {
    gap: 1rem;
  }

  .nav-link {
    font-size: 0.9rem;
    padding: 0.4rem 0.8rem;
  }
}
</style>
