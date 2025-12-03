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
      const errorMessage =
        err.response?.data?.message ||
        "Failed to create product. Please try again.";

      showError("Creation Failed", errorMessage);
      console.error("Error creating product:", err);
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
