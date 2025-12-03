import { ref, type Ref } from "vue";
import { IMAGE_VALIDATION } from "../constants/validation";
import { useAlert } from "./useAlert";

export function useImageUpload() {
  const { showError } = useAlert();

  const imageFile: Ref<File | null> = ref(null);
  const imagePreview: Ref<string | null> = ref(null);
  const imageInput: Ref<HTMLInputElement | null> = ref(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const validateImage = (file: File): boolean => {
    // Check file type
    if (
      !(IMAGE_VALIDATION.ALLOWED_TYPES as readonly string[]).includes(file.type)
    ) {
      const fileExtension =
        file.name.split(".").pop()?.toUpperCase() || "Unknown";
      showError(
        "Invalid File Type",
        `File type "${fileExtension}" is not supported.\n\n` +
          `Allowed types: JPEG, JPG, PNG, GIF, WEBP\n` +
          `Your file type: ${file.type || "Unknown"}`
      );
      return false;
    }

    // Check file size
    if (file.size > IMAGE_VALIDATION.MAX_SIZE) {
      const fileSize = formatFileSize(file.size);
      const maxSize = formatFileSize(IMAGE_VALIDATION.MAX_SIZE);
      const difference = formatFileSize(file.size - IMAGE_VALIDATION.MAX_SIZE);

      showError(
        "File Too Large",
        `Your image is too large!\n\n` +
          `📁 Your file size: ${fileSize}\n` +
          `✅ Maximum allowed: ${maxSize}\n` +
          `❌ Over limit by: ${difference}\n\n` +
          `Please compress your image or choose a smaller file.`
      );
      return false;
    }

    return true;
  };

  const createPreview = (file: File): void => {
    const reader = new FileReader();
    reader.onload = (e: ProgressEvent<FileReader>) => {
      if (e.target?.result) {
        imagePreview.value = e.target.result as string;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleImageChange = (event: Event): void => {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];

    if (file) {
      if (validateImage(file)) {
        imageFile.value = file;
        createPreview(file);
      } else {
        // Clear input if validation fails
        if (imageInput.value) {
          imageInput.value.value = "";
        }
      }
    }
  };

  const handleDrop = (event: DragEvent): void => {
    event.preventDefault();
    const file = event.dataTransfer?.files[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      showError(
        "Invalid File",
        `The dropped file is not an image.\n\n` +
          `File type: ${file.type || "Unknown"}\n` +
          `Please drop an image file (JPEG, PNG, GIF, WEBP)`
      );
      return;
    }

    // Simulate file input change
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);

    if (imageInput.value) {
      imageInput.value.files = dataTransfer.files;
      handleImageChange({ target: imageInput.value } as any);
    }
  };

  const handleDragOver = (event: DragEvent): void => {
    event.preventDefault();
  };

  const openFilePicker = (): void => {
    imageInput.value?.click();
  };

  const removeImage = (): void => {
    imageFile.value = null;
    imagePreview.value = null;
    if (imageInput.value) {
      imageInput.value.value = "";
    }
  };

  return {
    imageFile,
    imagePreview,
    imageInput,
    handleImageChange,
    handleDrop,
    handleDragOver,
    openFilePicker,
    removeImage,
  };
}
