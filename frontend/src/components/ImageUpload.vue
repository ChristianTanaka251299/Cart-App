<script setup lang="ts">
import { toRefs } from "vue";

interface Props {
  imagePreview: string | null;
}

interface Emits {
  (e: "click"): void;
  (e: "drop", event: DragEvent): void;
  (e: "dragover", event: DragEvent): void;
  (e: "remove"): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const { imagePreview } = toRefs(props);
</script>

<template>
  <div
    class="image-dropzone"
    :class="{ 'has-image': imagePreview }"
    @click="emit('click')"
    @drop="emit('drop', $event)"
    @dragover="emit('dragover', $event)"
  >
    <!-- Preview or Upload Area -->
    <div v-if="!imagePreview" class="upload-placeholder">
      <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
      <p class="upload-text">Click to upload or drag and drop</p>
      <p class="upload-hint">PNG, JPG, GIF, WEBP up to 5MB</p>
    </div>

    <div v-else class="image-preview-container">
      <img :src="imagePreview" alt="Preview" class="preview-image" />
      <button
        type="button"
        class="btn-remove-image"
        @click.stop="emit('remove')"
        title="Remove image"
      >
        ✕
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.image-dropzone {
  border: 2px dashed #ddd;
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  background-color: #fafafa;

  &:hover {
    border-color: #42b983;
    background-color: #f0faf5;
  }

  &.has-image {
    padding: 0;
    border: none;
    background-color: transparent;
  }
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: #999;
  }

  .upload-text {
    margin: 0;
    color: #2c3e50;
    font-weight: 600;
  }

  .upload-hint {
    margin: 0;
    color: #999;
    font-size: 0.875rem;
  }
}

.image-preview-container {
  position: relative;

  .preview-image {
    width: 100%;
    max-height: 400px;
    object-fit: contain;
    border-radius: 8px;
  }

  .btn-remove-image {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 32px;
    height: 32px;
    background-color: #e74c3c;
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.25rem;
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
      background-color: #c0392b;
      transform: scale(1.1);
    }
  }
}
</style>
