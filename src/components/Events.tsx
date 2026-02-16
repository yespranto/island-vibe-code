import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PartyPopper, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
  {
    title: "Full Moon Reggae Party",
    date: "Every Full Moon",
    desc: "All-night celebration with guest DJs, fire show, and tropical drink specials.",
  },
  {
    title: "Sunday Jam Session",
    date: "Every Sunday 7 PM",
    desc: "Bring your instrument or just your vibes. Open mic, open heart.",
  },
  {
    title: "Dancehall Fridays",
    date: "Every Friday 9 PM",
    desc: "The biggest dancehall party on Phratamnak hill. Guest selectors monthly.",
  },
];

const Events = () => {
  return (
    <section id="events" className="section-padding relative">
      <div className="absolute inset-0 gradient-sunset pointer-events-none" />
      <div className="container mx-auto max-w-5xl relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display text-accent mb-4">Events & Private Parties</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Birthdays, private bookings, live nights — we make every gathering unforgettable.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card p-6 hover:border-accent/40 transition-all duration-300"
            >
              <PartyPopper className="w-8 h-8 text-secondary mb-4" />
              <h3 className="font-display text-xl text-foreground mb-1">{event.title}</h3>
              <p className="text-sm text-primary font-medium mb-3 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {event.date}
              </p>
              <p className="text-sm text-muted-foreground">{event.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Booking CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-8 md:p-12 text-center max-w-2xl mx-auto"
        >
          <Users className="w-10 h-10 text-secondary mx-auto mb-4" />
          <h3 className="font-display text-2xl text-foreground mb-3">Book Your Private Party</h3>
          <p className="text-muted-foreground mb-6">
            Let us host your next celebration. Custom packages, drink deals, and dedicated DJ sets available.
          </p>
          <Button variant="glow" size="lg" asChild>
            <Link to="/contact">Get in Touch</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Events;
