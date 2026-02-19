import { motion } from "framer-motion";
import { MapPin, Clock, Phone, MessageCircle, Instagram, Facebook, Navigation, Car, Bike } from "lucide-react";
import { Button } from "@/components/ui/button";
import contactHero from "@/assets/bar-photo-10.webp";

const Contact = () => {
  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute inset-0 gradient-sunset pointer-events-none" />
      <div className="container mx-auto max-w-5xl relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-display text-secondary text-glow-yellow mb-4">
            Come for the Music
          </h2>
          <p className="text-2xl font-display text-foreground/80">Stay for the Vibes.</p>
        </motion.div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-xl overflow-hidden mb-12 aspect-[16/7]"
        >
          <img src={contactHero} alt="Reggae Bar exterior at night" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="glass-card p-6 flex items-start gap-4">
              <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-lg text-foreground mb-1">Location</h3>
                <p className="text-muted-foreground">389 1179 Phra Tam Nak 5, Pattaya City, Bang Lamung District, Chon Buri 20150</p>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <Clock className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-lg text-foreground mb-1">Hours</h3>
                <p className="text-muted-foreground">Daily: 4 PM – 2 AM</p>
                <p className="text-xs text-muted-foreground mt-1">Happy Hour: 5 PM – 8 PM</p>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-lg text-foreground mb-1">Get in Touch</h3>
                <p className="text-muted-foreground">+66 XX XXX XXXX</p>
                <p className="text-xs text-muted-foreground mt-1">WhatsApp or call anytime after 3 PM</p>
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
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3892.2!2d100.87!3d12.91!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310297ea7cd2d5a5%3A0x85a33f92042e132e!2sPHRATAMNAK%20REGGAE%20BAR%20PATTAYA!5e0!3m2!1sen!2sth!4v1"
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

        {/* How to get here */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-display text-2xl text-primary text-glow-green text-center mb-6">How to Get Here</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card p-5 text-center">
              <Car className="w-8 h-8 text-secondary mx-auto mb-3" />
              <h4 className="font-display text-foreground mb-2">By Taxi / Grab</h4>
              <p className="text-sm text-muted-foreground">
                Tell the driver "Phratamnak Soi 5" or share the Google Maps pin. About 10 min from Walking Street.
              </p>
            </div>
            <div className="glass-card p-5 text-center">
              <Bike className="w-8 h-8 text-primary mx-auto mb-3" />
              <h4 className="font-display text-foreground mb-2">By Motorbike</h4>
              <p className="text-sm text-muted-foreground">
                Easy ride up Phratamnak hill. Free parking right outside the bar. Helmets on!
              </p>
            </div>
            <div className="glass-card p-5 text-center">
              <Navigation className="w-8 h-8 text-accent mx-auto mb-3" />
              <h4 className="font-display text-foreground mb-2">Songthaew</h4>
              <p className="text-sm text-muted-foreground">
                Take a baht bus to Phratamnak junction, then a short 5-minute walk up the hill.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
