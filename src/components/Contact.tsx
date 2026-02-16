import { motion } from "framer-motion";
import { MapPin, Clock, Phone, MessageCircle, Instagram, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute inset-0 gradient-sunset pointer-events-none" />
      <div className="container mx-auto max-w-5xl relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display text-secondary text-glow-yellow mb-4">
            Come for the Music
          </h2>
          <p className="text-2xl font-display text-foreground/80">Stay for the Vibes.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-card p-6 flex items-start gap-4">
              <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-lg text-foreground mb-1">Location</h3>
                <p className="text-muted-foreground">Phratamnak Hill, Pattaya, Thailand</p>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <Clock className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-lg text-foreground mb-1">Hours</h3>
                <p className="text-muted-foreground">Mon – Thu: 5 PM – 1 AM</p>
                <p className="text-muted-foreground">Fri – Sun: 4 PM – 2 AM</p>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-lg text-foreground mb-1">Get in Touch</h3>
                <p className="text-muted-foreground">+66 XX XXX XXXX</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="glow" size="lg" className="flex-1 gap-2" asChild>
                <a href="https://wa.me/66XXXXXXXX" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" /> WhatsApp
                </a>
              </Button>
              <Button variant="glow-outline" size="icon" asChild>
                <a href="#" aria-label="Instagram"><Instagram className="w-5 h-5" /></a>
              </Button>
              <Button variant="glow-outline" size="icon" asChild>
                <a href="#" aria-label="Facebook"><Facebook className="w-5 h-5" /></a>
              </Button>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card overflow-hidden rounded-xl h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3892.2!2d100.87!3d12.91!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzM2LjAiTiAxMDDCsDUyJzEyLjAiRQ!5e0!3m2!1sen!2sth!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Phratamnak Reggae Bar Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
