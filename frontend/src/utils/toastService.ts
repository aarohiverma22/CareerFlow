type ToastType = "success" | "error";

export const showToast = (_message: string, _type: ToastType = "success"): void => {
  // Toast notifications will be wired to the UI toast provider later.
};

export default showToast;
