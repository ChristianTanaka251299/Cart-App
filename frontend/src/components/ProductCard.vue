<script setup lang="ts">
import { computed, type ComputedRef } from "vue";
import type { Product } from "../types/product.types";

// Define props with types
interface Props {
  product: Product;
}

const props = defineProps<Props>();

// Define emits with types
interface Emits {
  (event: "add-to-cart", product: Product): void;
}

const emit = defineEmits<Emits>();

// Format price to IDR
const formattedPrice: ComputedRef<string> = computed(() => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(props.product.price);
});

// Handle add to cart
const handleAddToCart = (): void => {
  emit("add-to-cart", props.product);
};

// Check if out of stock
const isOutOfStock: ComputedRef<boolean> = computed(() => {
  return props.product.stock === 0;
});
</script>

<template>
  <div class="product-card">
    <!-- Product Image -->
    <div class="product-image">
      <img
        :src="product.image || 'https://via.placeholder.com/300'"
        :alt="product.name"
      />
      <div v-if="isOutOfStock" class="out-of-stock-badge">Out of Stock</div>
    </div>

    <!-- Product Info -->
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>

      <div class="product-details">
        <p class="product-price">{{ formattedPrice }}</p>
        <p class="product-stock">
          Stock:
          <span :class="{ 'low-stock': product.stock < 10 }">
            {{ product.stock }}
          </span>
        </p>
      </div>

      <!-- Add to Cart Button -->
      <button
        class="btn-add-to-cart"
        :disabled="isOutOfStock"
        @click="handleAddToCart"
      >
        <span v-if="isOutOfStock">Out of Stock</span>
        <span v-else>Add to Cart</span>
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.product-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
  }
}

.product-image {
  position: relative;
  width: 100%;
  height: 250px;
  overflow: hidden;
  background-color: #f5f5f5;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  &:hover img {
    transform: scale(1.05);
  }

  .out-of-stock-badge {
    position: absolute;
    top: 10px;
    right: 10px;
    background-color: #e74c3c;
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 4px;
    font-size: 0.875rem;
    font-weight: 600;
  }
}

.product-info {
  padding: 1.25rem;
}

.product-name {
  margin: 0 0 1rem 0;
  font-size: 1.25rem;
  color: #2c3e50;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-details {
  margin-bottom: 1rem;
}

.product-price {
  margin: 0 0 0.5rem 0;
  font-size: 1.5rem;
  color: #42b983;
  font-weight: 700;
}

.product-stock {
  margin: 0;
  font-size: 0.9rem;
  color: #666;

  span {
    font-weight: 600;
    color: #2c3e50;

    &.low-stock {
      color: #e67e22;
    }
  }
}

.btn-add-to-cart {
  width: 100%;
  padding: 0.75rem;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;

  &:hover:not(:disabled) {
    background-color: #359268;
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
    opacity: 0.6;
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }
}

@media (max-width: 768px) {
  .product-image {
    height: 200px;
  }

  .product-info {
    padding: 1rem;
  }

  .product-name {
    font-size: 1.1rem;
  }

  .product-price {
    font-size: 1.3rem;
  }
}
</style>
