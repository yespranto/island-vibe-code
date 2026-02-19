import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PartyPopper, Calendar, Users, Sparkles, Gift, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import eventsHero from "@/assets/bar-photo-1.webp";
import eventsParty from "@/assets/bar-photo-4.webp";

const events = [
  {
    title: "Full Moon Reggae Party",
    date: "Every Full Moon",
    desc: "All-night celebration with guest DJs, fire show, and tropical drink specials. Our biggest night of the month — don't miss it.",
    icon: Sparkles,
  },
  {
    title: "Sunday Jam Session",
    date: "Every Sunday 7 PM",
    desc: "Bring your instrument or just your vibes. Open mic, open heart. Musicians from around the world share the stage.",
    icon: Music,
  },
  {
    title: "Dancehall Fridays",
    date: "Every Friday 9 PM",
    desc: "The biggest dancehall party on Phratamnak hill. Guest selectors monthly. Dress to impress, dance to express.",
    icon: PartyPopper,
  },
  {
    title: "Birthday Bash Specials",
    date: "Any Day – Book Ahead",
    desc: "Celebrate your birthday reggae-style. Free birthday shot, decorated table, and a special shout-out from the DJ.",
    icon: Gift,
  },
];

const packages = [
  { name: "Chill Package", people: "Up to 10", includes: "Reserved area, welcome shots, custom playlist", price: "฿2,999" },
  { name: "Party Package", people: "Up to 20", includes: "VIP area, bucket deals, DJ shout-outs, decorations", price: "฿5,999" },
  { name: "Full Moon Package", people: "Up to 30", includes: "Exclusive zone, unlimited buckets (2hrs), live DJ set", price: "฿9,999" },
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
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-display text-accent mb-4">Events & Private Parties</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Birthdays, private bookings, live nights — we make every gathering unforgettable. 
            Your party, your music, your way.
          </p>
        </motion.div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-xl overflow-hidden mb-12 aspect-[16/7]"
        >
          <img src={eventsHero} alt="Full moon party at Reggae Bar" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <p className="font-display text-xl text-foreground">
              Unforgettable nights under the <span className="text-secondary">full moon</span>
            </p>
          </div>
        </motion.div>

        {/* Events grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 hover:border-accent/40 transition-all duration-300"
            >
              <event.icon className="w-8 h-8 text-secondary mb-4" />
              <h3 className="font-display text-xl text-foreground mb-1">{event.title}</h3>
              <p className="text-sm text-primary font-medium mb-3 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {event.date}
              </p>
              <p className="text-sm text-muted-foreground">{event.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Party packages */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="font-display text-2xl text-secondary text-glow-yellow text-center mb-8">
            🎉 Party Packages
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 text-center hover:border-secondary/40 transition-all duration-300"
              >
                <h4 className="font-display text-lg text-foreground mb-2">{pkg.name}</h4>
                <p className="text-xs text-muted-foreground mb-1">{pkg.people}</p>
                <p className="text-sm text-muted-foreground mb-4">{pkg.includes}</p>
                <p className="font-display text-2xl text-primary text-glow-green">{pkg.price}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Private party image + CTA */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden aspect-square"
          >
            <img src={eventsParty} alt="Private party setup at Reggae Bar" className="w-full h-full object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 text-center"
          >
            <Users className="w-10 h-10 text-secondary mx-auto mb-4" />
            <h3 className="font-display text-2xl text-foreground mb-3">Book Your Private Party</h3>
            <p className="text-muted-foreground mb-6">
              Let us host your next celebration. Custom packages, drink deals, and dedicated DJ sets available. 
              We handle everything — you just show up and enjoy.
            </p>
            <Button variant="glow" size="lg" asChild>
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Events;
