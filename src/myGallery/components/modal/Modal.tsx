import React, { useEffect } from "react";

interface ModalProp {
  open: boolean;
  closed: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProp> = ({ open, closed, children }) => {
 
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
     <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-black/70 to-black/50 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0" onClick={closed} />
      <div className="relative w-[92%] max-w-4xl max-h-[92vh] overflow-hidden rounded-3xl bg-white shadow-2xl transform transition-all duration-300 animate-slideUp">
        <div className="max-h-[92vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
          
          <div className="p-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
