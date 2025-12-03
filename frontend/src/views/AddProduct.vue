<!-- src/views/AddProduct.vue -->
<script setup lang="ts">
import ImageUpload from "../components/ImageUpload.vue";
import { useProductForm } from "../composables/useProductForm";
import { useImageUpload } from "../composables/useImageUpload";
import type { ProductFormData } from "../types/product.types";

const {
  name,
  price,
  stock,
  errors,
  loading,
  handleSubmit,
  resetForm,
  submitProduct,
  handleReset,
} = useProductForm();

const {
  imageFile,
  imagePreview,
  imageInput,
  handleImageChange,
  handleDrop,
  handleDragOver,
  openFilePicker,
  removeImage,
} = useImageUpload();

const onSubmit = handleSubmit(async (values) => {
  await submitProduct(values as ProductFormData, imageFile.value, () => {
    resetForm();
    removeImage();
  });
});

const onReset = async (): Promise<void> => {
  await handleReset(removeImage);
};
</script>

<template>
  <div class="add-product-container">
    <div class="form-card">
      <h1>Add New Product</h1>

      <form @submit="onSubmit">
        <!-- Product Name -->
        <div class="form-group">
          <label for="name">Product Name *</label>
          <input
            id="name"
            v-model="name"
            type="text"
            placeholder="Enter product name"
            :class="{ 'input-error': errors.name }"
          />
          <span v-if="errors.name" class="error-message">
            {{ errors.name }}
          </span>
        </div>

        <!-- Price -->
        <div class="form-group">
          <label for="price">Price (Rp) *</label>
          <input
            id="price"
            v-model="price"
            type="number"
            min="0"
            step="1000"
            placeholder="Enter price"
            :class="{ 'input-error': errors.price }"
          />
          <span v-if="errors.price" class="error-message">
            {{ errors.price }}
          </span>
        </div>

        <!-- Stock -->
        <div class="form-group">
          <label for="stock">Stock *</label>
          <input
            id="stock"
            v-model="stock"
            type="number"
            min="0"
            placeholder="Enter stock quantity"
            :class="{ 'input-error': errors.stock }"
          />
          <span v-if="errors.stock" class="error-message">
            {{ errors.stock }}
          </span>
        </div>

        <!-- Image Upload -->
        <div class="form-group">
          <label>Product Image (Optional)</label>

          <input
            ref="imageInput"
            type="file"
            accept="image/*"
            @change="handleImageChange"
            style="display: none"
          />

          <ImageUpload
            :image-preview="imagePreview"
            @click="openFilePicker"
            @drop="handleDrop"
            @dragover="handleDragOver"
            @remove="removeImage"
          />
        </div>

        <!-- Buttons -->
        <div class="form-actions">
          <button type="submit" class="btn btn-primary" :disabled="loading">
            {{ loading ? "Creating..." : "Create Product" }}
          </button>

          <button
            type="button"
            class="btn btn-secondary"
            @click="onReset"
            :disabled="loading"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped lang="scss">
.add-product-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.form-card {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  h1 {
    margin: 0 0 1.5rem 0;
    color: #2c3e50;
    font-size: 1.75rem;
  }
}

.form-group {
  margin-bottom: 1.5rem;

  label {
    display: block;
    margin-bottom: 0.5rem;
    color: #2c3e50;
    font-weight: 600;
    font-size: 0.95rem;
  }

  input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    transition: border-color 0.3s;

    &:focus {
      outline: none;
      border-color: #42b983;
      box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.1);
    }

    &.input-error {
      border-color: #e74c3c;

      &:focus {
        box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
      }
    }
  }

  .error-message {
    display: block;
    margin-top: 0.5rem;
    color: #e74c3c;
    font-size: 0.875rem;
    font-weight: 500;
  }
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &-primary {
    background-color: #42b983;
    color: white;
    flex: 1;

    &:hover:not(:disabled) {
      background-color: #359268;
      transform: translateY(-1px);
      box-shadow: 0 4px 8px rgba(66, 185, 131, 0.3);
    }
  }

  &-secondary {
    background-color: #f5f5f5;
    color: #666;

    &:hover:not(:disabled) {
      background-color: #e0e0e0;
    }
  }
}

@media (max-width: 768px) {
  .add-product-container {
    padding: 1rem;
  }

  .form-card {
    padding: 1.5rem;

    h1 {
      font-size: 1.5rem;
    }
  }

  .form-actions {
    flex-direction: column;
  }
}
</style>
