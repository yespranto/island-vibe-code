import { motion } from "framer-motion";
import { Music, Mic, Radio, Guitar } from "lucide-react";

const genres = [
  { name: "Reggae", icon: Music, color: "text-primary glow-green" },
  { name: "Dancehall", icon: Radio, color: "text-secondary glow-yellow" },
  { name: "Dub", icon: Music, color: "text-accent glow-red" },
  { name: "Ska", icon: Guitar, color: "text-primary glow-green" },
];

const schedule = [
  { day: "Monday", event: "Roots Reggae Night", time: "8 PM" },
  { day: "Wednesday", event: "Dancehall Vibes", time: "9 PM" },
  { day: "Friday", event: "Live Band Night", time: "8 PM" },
  { day: "Saturday", event: "DJ Dub Sessions", time: "9 PM" },
  { day: "Sunday", event: "Acoustic Jam Night", time: "7 PM" },
];

const MusicSection = () => {
  return (
    <section id="music" className="section-padding relative">
      <div className="absolute inset-0 gradient-sunset pointer-events-none" />
      <div className="container mx-auto max-w-5xl relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display text-secondary text-glow-yellow mb-4">
            Feel the Groove
          </h2>
          <p className="text-muted-foreground text-lg">Live DJs • Guest Bands • Jam Nights</p>
        </motion.div>

        {/* Genre cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {genres.map((genre, i) => (
            <motion.div
              key={genre.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 text-center hover:scale-105 transition-transform duration-300"
            >
              <div className={`w-12 h-12 rounded-full bg-card flex items-center justify-center mx-auto mb-3 ${genre.color}`}>
                <genre.icon className="w-6 h-6" />
              </div>
              <p className="font-display text-lg text-foreground">{genre.name}</p>
            </motion.div>
          ))}
        </div>

        {/* Schedule */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 max-w-2xl mx-auto"
        >
          <h3 className="font-display text-2xl text-primary text-glow-green mb-6 text-center flex items-center justify-center gap-2">
            <Mic className="w-5 h-5" /> Weekly Schedule
          </h3>
          <div className="space-y-4">
            {schedule.map((item) => (
              <div key={item.day} className="flex items-center justify-between py-3 border-b border-border/30 last:border-0">
                <div>
                  <span className="font-display text-secondary">{item.day}</span>
                  <p className="text-sm text-muted-foreground">{item.event}</p>
                </div>
                <span className="text-sm text-primary font-medium">{item.time}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MusicSection;
