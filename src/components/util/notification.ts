import {toast, ToastOptions} from "react-toastify";

export const notification = (message: string, type: "success" | "warning" | "error") => {
    const options: ToastOptions = {
        position: "top-right",
        className: "toast-container",
        bodyClassName: "toast-message"
    };

    switch (type) {
        case "success":
            toast.success(message, options)
            break;
        case "warning":
            toast.warn(message, options)
            break;
        case "error":
            toast.error(message, options)
            break;
    }
}