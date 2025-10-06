import React from "react";
interface ModalProp {
  open: boolean;
  closed: () => void;
  children: React.ReactNode;
}
const Modal: React.FC<ModalProp> = ({ children, closed, open }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      
      <div className="relative w-full max-w-lg rounded-2xl bg-white/80 shadow-xl p-6 animate-fadeIn">
       
        <button
          onClick={closed}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 transition-colors duration-200"
        >
          ✕
        </button>
       
        <div className="text-center">{children}</div>
      </div>
    </div>
  );
};
export default Modal;