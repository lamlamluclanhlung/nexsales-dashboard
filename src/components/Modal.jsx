import React from "react";
import ReactDOM from "react-dom";

export default function Modal({ isOpen, title, children, onClose }) {
  if (!isOpen) return null;

  const modalRoot = document.getElementById("modal-root") || document.body;

  return ReactDOM.createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "white",
          padding: 20,
          borderRadius: 8,
          minWidth: 320,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {title && <h3>{title}</h3>}
        {children}
      </div>
    </div>,
    modalRoot
  );
}
