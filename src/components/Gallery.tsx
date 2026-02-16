import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import drinksHero from "@/assets/drinks-hero.jpg";
import musicBand from "@/assets/music-band.jpg";
import eventsParty from "@/assets/events-party.jpg";
import vibeHero from "@/assets/vibe-hero.jpg";

const galleryImages = [
  { src: gallery1, alt: "Phratamnak Reggae Bar exterior with neon sign" },
  { src: gallery2, alt: "Live entertainment at Reggae Bar" },
  { src: gallery3, alt: "Bar vibes and pool tables" },
  { src: gallery4, alt: "Reggae Bar nightlife atmosphere" },
  { src: gallery5, alt: "Friends playing pool at the bar" },
  { src: gallery6, alt: "International crowd enjoying cocktails" },
  { src: drinksHero, alt: "Signature tropical cocktails" },
  { src: musicBand, alt: "Live reggae band on stage" },
  { src: eventsParty, alt: "Private party celebration" },
  { src: vibeHero, alt: "Cozy bar interior with pool table" },
];

const Gallery = () => {
  const [selected, setSelected] = useState<number | null>(null);

  const navigate = (dir: number) => {
    if (selected === null) return;
    setSelected((selected + dir + galleryImages.length) % galleryImages.length);
  };

  return (
    <section id="gallery" className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-display gradient-reggae-text mb-4">Gallery</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Nights you won't forget. From pool tournaments to full moon parties — here's a taste of the vibes.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {galleryImages.map((img, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(i)}
              className={`relative overflow-hidden rounded-lg group cursor-pointer ${
                i === 0 || i === 5 ? "md:row-span-2 aspect-[3/4]" : "aspect-[3/2]"
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <span className="text-xs font-medium text-foreground">{img.alt}</span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Lightbox with navigation */}
        <AnimatePresence>
          {selected !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-background/90 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setSelected(null)}
            >
              <button
                className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors z-10"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
              >
                <X size={32} />
              </button>
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground hover:text-primary transition-colors z-10 glass-card p-2 rounded-full"
                onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground hover:text-primary transition-colors z-10 glass-card p-2 rounded-full"
                onClick={(e) => { e.stopPropagation(); navigate(1); }}
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
              <motion.img
                key={selected}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                src={galleryImages[selected].src}
                alt={galleryImages[selected].alt}
                className="max-w-full max-h-[85vh] rounded-xl object-contain"
                onClick={(e) => e.stopPropagation()}
              />
              <div className="absolute bottom-6 text-center text-sm text-muted-foreground">
                {selected + 1} / {galleryImages.length}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;
