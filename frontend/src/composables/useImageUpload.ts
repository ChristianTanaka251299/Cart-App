import { ref, type Ref } from "vue";
import { IMAGE_VALIDATION } from "../constants/validation";
import { useAlert } from "./useAlert";

export function useImageUpload() {
  const { showError } = useAlert();

  const imageFile: Ref<File | null> = ref(null);
  const imagePreview: Ref<string | null> = ref(null);
  const imageInput: Ref<HTMLInputElement | null> = ref(null);

  const validateImage = (file: File): boolean => {
    if (
      !(IMAGE_VALIDATION.ALLOWED_TYPES as readonly string[]).includes(file.type)
    ) {
      showError(
        "Invalid File Type",
        "Please select a valid image file (JPEG, PNG, GIF, WEBP)"
      );
      return false;
    }

    if (file.size > IMAGE_VALIDATION.MAX_SIZE) {
      showError("File Too Large", "Image size must be less than 5MB");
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

    if (file && validateImage(file)) {
      imageFile.value = file;
      createPreview(file);
    }
  };

  const handleDrop = (event: DragEvent): void => {
    event.preventDefault();
    const file = event.dataTransfer?.files[0];

    if (file && file.type.startsWith("image/")) {
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(file);

      if (imageInput.value) {
        imageInput.value.files = dataTransfer.files;
        handleImageChange({ target: imageInput.value } as any);
      }
    } else if (file) {
      showError("Invalid File", "Please drop an image file");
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
