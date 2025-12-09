import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { hideToast, selectToasts } from "../features/ui/uiSlice";

export default function ToastContainer() {
  const toasts = useSelector(selectToasts);
  const dispatch = useDispatch();

  return (
    <div
      style={{
        position: "fixed",
        top: 16,
        right: 16,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        zIndex: 9999,
      }}
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          style={{
            padding: "8px 12px",
            borderRadius: 4,
            background:
              toast.type === "error" ? "#fee2e2" : "#dcfce7",
            border:
              toast.type === "error"
                ? "1px solid #ef4444"
                : "1px solid #22c55e",
          }}
          onClick={() => dispatch(hideToast(toast.id))}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
