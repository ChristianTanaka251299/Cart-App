// src/composables/useAlert.ts

import Swal, { type SweetAlertIcon, type SweetAlertResult } from "sweetalert2";

// Define return type of useAlert
interface UseAlertReturn {
  showToast: (
    message: string,
    icon?: SweetAlertIcon
  ) => Promise<SweetAlertResult>;
  showSuccess: (
    title: string,
    text?: string,
    confirmText?: string
  ) => Promise<SweetAlertResult>;
  showError: (
    title: string,
    text?: string,
    confirmText?: string
  ) => Promise<SweetAlertResult>;
  showWarning: (
    title: string,
    text?: string,
    confirmText?: string
  ) => Promise<SweetAlertResult>;
  showInfo: (
    title: string,
    text?: string,
    confirmText?: string
  ) => Promise<SweetAlertResult>;
  showConfirm: (
    title: string,
    text?: string,
    confirmText?: string,
    cancelText?: string
  ) => Promise<boolean>;
  showDeleteConfirm: (
    title?: string,
    text?: string,
    confirmText?: string,
    cancelText?: string
  ) => Promise<boolean>;
  showLoading: (title?: string, text?: string) => void;
  closeAlert: () => void;
}

export const useAlert = (): UseAlertReturn => {
  /**
   * Toast notification (top-right corner)
   * @param message - Message to display
   * @param icon - Icon type (success, error, warning, info, question)
   */
  const showToast = (
    message: string,
    icon: SweetAlertIcon = "success"
  ): Promise<SweetAlertResult> => {
    return Swal.fire({
      icon: icon,
      title: message,
      timer: 1500,
      showConfirmButton: false,
      position: "top-end",
      toast: true,
    });
  };

  /**
   * Success alert
   * @param title - Alert title
   * @param text - Alert text (optional)
   * @param confirmText - Confirm button text
   */
  const showSuccess = (
    title: string,
    text: string = "",
    confirmText: string = "OK"
  ): Promise<SweetAlertResult> => {
    return Swal.fire({
      icon: "success",
      title: title,
      text: text,
      confirmButtonColor: "#42b983",
      confirmButtonText: confirmText,
    });
  };

  /**
   * Error alert
   * @param title - Alert title
   * @param text - Alert text (optional)
   * @param confirmText - Confirm button text
   */
  const showError = (
    title: string,
    text: string = "",
    confirmText: string = "OK"
  ): Promise<SweetAlertResult> => {
    return Swal.fire({
      icon: "error",
      title: title,
      text: text,
      confirmButtonColor: "#e74c3c",
      confirmButtonText: confirmText,
    });
  };

  /**
   * Warning alert
   * @param title - Alert title
   * @param text - Alert text (optional)
   * @param confirmText - Confirm button text
   */
  const showWarning = (
    title: string,
    text: string = "",
    confirmText: string = "OK"
  ): Promise<SweetAlertResult> => {
    return Swal.fire({
      icon: "warning",
      title: title,
      text: text,
      confirmButtonColor: "#f39c12",
      confirmButtonText: confirmText,
    });
  };

  /**
   * Info alert
   * @param title - Alert title
   * @param text - Alert text (optional)
   * @param confirmText - Confirm button text
   */
  const showInfo = (
    title: string,
    text: string = "",
    confirmText: string = "OK"
  ): Promise<SweetAlertResult> => {
    return Swal.fire({
      icon: "info",
      title: title,
      text: text,
      confirmButtonColor: "#3498db",
      confirmButtonText: confirmText,
    });
  };

  /**
   * Confirmation dialog
   * @param title - Alert title
   * @param text - Alert text
   * @param confirmText - Confirm button text
   * @param cancelText - Cancel button text
   * @returns Promise<boolean> - true if confirmed, false if cancelled
   */
  const showConfirm = async (
    title: string,
    text: string = "",
    confirmText: string = "Yes",
    cancelText: string = "Cancel"
  ): Promise<boolean> => {
    const result: SweetAlertResult = await Swal.fire({
      title: title,
      text: text,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#42b983",
      cancelButtonColor: "#95a5a6",
      confirmButtonText: confirmText,
      cancelButtonText: cancelText,
    });

    return result.isConfirmed;
  };

  /**
   * Delete confirmation dialog (red button)
   * @param title - Alert title
   * @param text - Alert text
   * @param confirmText - Confirm button text
   * @param cancelText - Cancel button text
   * @returns Promise<boolean> - true if confirmed, false if cancelled
   */
  const showDeleteConfirm = async (
    title: string = "Are you sure?",
    text: string = "This action cannot be undone",
    confirmText: string = "Yes, delete it",
    cancelText: string = "Cancel"
  ): Promise<boolean> => {
    const result: SweetAlertResult = await Swal.fire({
      title: title,
      text: text,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e74c3c",
      cancelButtonColor: "#95a5a6",
      confirmButtonText: confirmText,
      cancelButtonText: cancelText,
    });

    return result.isConfirmed;
  };

  /**
   * Loading alert with spinner
   * @param title - Loading title
   * @param text - Loading text
   */
  const showLoading = (
    title: string = "Processing...",
    text: string = "Please wait"
  ): void => {
    Swal.fire({
      title: title,
      text: text,
      allowOutsideClick: false,
      allowEscapeKey: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });
  };

  /**
   * Close any open alert
   */
  const closeAlert = (): void => {
    Swal.close();
  };

  // Return all functions
  return {
    showToast,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showConfirm,
    showDeleteConfirm,
    showLoading,
    closeAlert,
  };
};
