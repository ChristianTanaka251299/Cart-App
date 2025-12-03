// src/composables/useProductForm.ts
import { ref, type Ref } from "vue";
import { useRouter } from "vue-router";
import { useForm, useField } from "vee-validate";
import * as yup from "yup";
import { productAPI } from "../services/api/product.api";
import { useAlert } from "./useAlert";
import type { ProductFormData } from "../types/product.types";

const schema = yup.object({
  name: yup
    .string()
    .required("Product name is required")
    .min(3, "Name must be at least 3 characters"),
  price: yup
    .number()
    .required("Price is required")
    .positive("Price must be positive")
    .min(1, "Price must be at least 1"),
  stock: yup
    .number()
    .required("Stock is required")
    .integer("Stock must be a whole number")
    .min(0, "Stock cannot be negative"),
});

export function useProductForm() {
  const router = useRouter();
  const { showSuccess, showError, showConfirm, showToast } = useAlert();
  const loading: Ref<boolean> = ref(false);

  const { handleSubmit, errors, resetForm } = useForm({
    validationSchema: schema,
  });

  const { value: name } = useField<string>("name");
  const { value: price } = useField<number>("price");
  const { value: stock } = useField<number>("stock");

  const createFormData = (
    values: ProductFormData,
    imageFile: File | null
  ): FormData => {
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("price", values.price.toString());
    formData.append("stock", values.stock.toString());

    if (imageFile) {
      formData.append("image", imageFile);
    }

    return formData;
  };

  const parseErrorMessage = (
    error: any
  ): { title: string; message: string } => {
    console.error("Error details:", error);

    // Backend structured errors
    if (error.response?.data?.details) {
      const details = error.response.data.details;

      // File size error
      if (details.maxSize) {
        return {
          title: "Image Too Large",
          message:
            `Your image is too large!\n\n` +
            `📁 Your file size: ${details.yourFileSize}\n` +
            `✅ Maximum allowed: ${details.maxSize}\n\n` +
            `Please compress your image or choose a smaller file.`,
        };
      }

      // File type error
      if (details.allowedTypes) {
        return {
          title: "Invalid File Type",
          message:
            `${details.error}\n\n` + `Allowed types: ${details.allowedTypes}`,
        };
      }

      // Validation errors (array)
      if (details.errors && Array.isArray(details.errors)) {
        return {
          title: "Validation Error",
          message: details.errors.join("\n"),
        };
      }

      // Missing fields
      if (details.missing && Array.isArray(details.missing)) {
        return {
          title: "Missing Information",
          message: details.missing.join("\n"),
        };
      }

      // Generic error with details
      if (details.error) {
        return {
          title: error.response.data.message || "Error",
          message: details.error,
        };
      }
    }

    // Check for timeout
    if (error.code === "ECONNABORTED" || error.message?.includes("timeout")) {
      return {
        title: "Connection Timeout",
        message:
          "The request took too long to complete.\n\n" +
          "This might be due to a large file or slow connection.\n\n" +
          "Please try again.",
      };
    }

    // Network errors
    if (error.code === "ERR_NETWORK" || !error.response) {
      return {
        title: "Network Error",
        message:
          "Unable to connect to the server.\n\n" +
          "Please check your internet connection and try again.",
      };
    }

    // Server errors (500+)
    if (error.response?.status >= 500) {
      return {
        title: "Server Error",
        message:
          "Something went wrong on the server.\n\n" +
          "Please try again later or contact support.",
      };
    }

    // 400 Bad Request with message
    if (error.response?.status === 400 && error.response?.data?.message) {
      return {
        title: "Invalid Request",
        message: error.response.data.message,
      };
    }

    // Default error
    return {
      title: "Creation Failed",
      message:
        error.response?.data?.message ||
        "Failed to create product. Please try again.",
    };
  };

  const submitProduct = async (
    values: ProductFormData,
    imageFile: File | null,
    onSuccess: () => void
  ): Promise<void> => {
    loading.value = true;

    try {
      const formData = createFormData(values, imageFile);
      await productAPI.createProduct(formData);

      await showSuccess(
        "Product Created!",
        `${values.name} has been added to catalog`,
        "Go to Catalog"
      );

      onSuccess();
      router.push("/");
    } catch (err: any) {
      console.error("Error creating product:", err);

      const { title, message } = parseErrorMessage(err);
      showError(title, message);
    } finally {
      loading.value = false;
    }
  };

  const handleReset = async (onReset: () => void): Promise<void> => {
    const confirmed = await showConfirm(
      "Reset Form?",
      "All entered data will be cleared",
      "Yes, reset it"
    );

    if (confirmed) {
      resetForm();
      onReset();
      showToast("Form reset", "success");
    }
  };

  return {
    name,
    price,
    stock,
    errors,
    loading,
    handleSubmit,
    resetForm,
    submitProduct,
    handleReset,
  };
}
