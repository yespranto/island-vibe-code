import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import popupImage from "@/assets/popup-hiring.jpeg";

const HiringPopup = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("hiring-popup-dismissed");
    if (!dismissed) {
      const timer = setTimeout(() => setOpen(true), 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  const close = () => {
    setOpen(false);
    sessionStorage.setItem("hiring-popup-dismissed", "true");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            onClick={close}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 40 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="relative max-w-sm w-full pointer-events-auto rounded-xl overflow-hidden shadow-2xl border-2 border-primary/40">
              <button
                onClick={close}
                className="absolute top-2 right-2 z-10 bg-black/70 hover:bg-black rounded-full p-1.5 text-white transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>
              <img
                src={popupImage}
                alt="Hiring - Phratamnak Reggae Bar"
                className="w-full h-auto block"
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default HiringPopup;
