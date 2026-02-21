import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import popupImage from "@/assets/popup-hiring.png";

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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm"
            onClick={close}
          />

          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 60, rotateX: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 40 }}
            transition={{
              type: "spring",
              damping: 18,
              stiffness: 250,
              mass: 0.8,
            }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
          >
            <motion.div
              className="relative max-w-sm w-full pointer-events-auto rounded-2xl overflow-visible shadow-[0_0_40px_hsl(var(--primary)/0.4),0_20px_60px_rgba(0,0,0,0.5)] border-2 border-primary/50"
              animate={{
                boxShadow: [
                  "0 0 30px hsl(var(--primary) / 0.3), 0 20px 60px rgba(0,0,0,0.5)",
                  "0 0 50px hsl(var(--primary) / 0.6), 0 20px 60px rgba(0,0,0,0.5)",
                  "0 0 30px hsl(var(--primary) / 0.3), 0 20px 60px rgba(0,0,0,0.5)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Close button */}
              <motion.button
                onClick={close}
                className="absolute -top-3 -right-3 z-20 bg-red-600 hover:bg-red-500 rounded-full p-2.5 text-white shadow-[0_0_15px_rgba(239,68,68,0.7)] transition-colors duration-200"
                aria-label="Close"
                whileHover={{ scale: 1.2, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                  boxShadow: [
                    "0 0 10px rgba(239,68,68,0.5)",
                    "0 0 25px rgba(239,68,68,0.8)",
                    "0 0 10px rgba(239,68,68,0.5)",
                  ],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <X size={20} />
              </motion.button>

              {/* Reggae stripe top */}
              <div className="reggae-stripe" />

              {/* Image */}
              <img
                src={popupImage}
                alt="รับสมัครพนักงานสาวสวย - Phratamnak Reggae Bar"
                className="w-full h-auto block rounded-2xl"
              />

              {/* Reggae stripe bottom */}
              <div className="reggae-stripe" />
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default HiringPopup;
