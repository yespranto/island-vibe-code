import { motion } from "framer-motion";
import { Music, Mic, Radio, Guitar, Headphones, Disc3 } from "lucide-react";
import musicHero from "@/assets/bar-photo-8b.webp";
import musicBand from "@/assets/bar-photo-6b.webp";

const genres = [
  { name: "Reggae", icon: Music, color: "text-primary glow-green", desc: "Roots & one-drop rhythms" },
  { name: "Dancehall", icon: Radio, color: "text-secondary glow-yellow", desc: "High-energy bashment" },
  { name: "Dub", icon: Headphones, color: "text-accent glow-red", desc: "Heavy bass & echo" },
  { name: "Ska", icon: Guitar, color: "text-primary glow-green", desc: "Upbeat & brassy" },
  { name: "Lovers Rock", icon: Disc3, color: "text-secondary glow-yellow", desc: "Smooth & romantic" },
  { name: "Roots", icon: Music, color: "text-accent glow-red", desc: "Conscious & spiritual" },
];

const schedule = [
  { day: "Monday", event: "Roots Reggae Night", time: "8 PM", desc: "Classic roots selections all night long" },
  { day: "Tuesday", event: "Open Playlist Night", time: "7 PM", desc: "Request your favorites from the DJ" },
  { day: "Wednesday", event: "Dancehall Vibes", time: "9 PM", desc: "Latest dancehall hits and classics" },
  { day: "Thursday", event: "Throwback Thursday", time: "8 PM", desc: "90s & 2000s reggae anthems" },
  { day: "Friday", event: "Live Band Night", time: "8 PM", desc: "Local & touring reggae bands live on stage" },
  { day: "Saturday", event: "DJ Dub Sessions", time: "9 PM", desc: "Deep dub and bass-heavy selections" },
  { day: "Sunday", event: "Acoustic Jam Night", time: "7 PM", desc: "Bring your instrument, share the stage" },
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
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-display text-secondary text-glow-yellow mb-4">
            Feel the Groove
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Live DJs • Guest Bands • Jam Nights — music is the heartbeat of our bar. 
            Every night brings a different sound, but the vibe stays the same.
          </p>
        </motion.div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-xl overflow-hidden mb-12 aspect-[16/7]"
        >
          <img src={musicHero} alt="DJ setup at Reggae Bar" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <p className="font-display text-xl text-foreground">
              Live music <span className="text-primary">every night</span>
            </p>
          </div>
        </motion.div>

        {/* Genre cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
          {genres.map((genre, i) => (
            <motion.div
              key={genre.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-5 text-center hover:scale-105 transition-transform duration-300"
            >
              <div className={`w-12 h-12 rounded-full bg-card flex items-center justify-center mx-auto mb-3 ${genre.color}`}>
                <genre.icon className="w-6 h-6" />
              </div>
              <p className="font-display text-lg text-foreground">{genre.name}</p>
              <p className="text-xs text-muted-foreground mt-1">{genre.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Live music image + schedule */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="rounded-xl overflow-hidden mb-4 aspect-square">
              <img src={musicBand} alt="Live band performing at Reggae Bar" className="w-full h-full object-cover" />
            </div>
            <div className="glass-card p-6">
              <h3 className="font-display text-xl text-primary mb-3">🎤 Open Mic Sundays</h3>
              <p className="text-muted-foreground text-sm">
                Got talent? Bring your guitar, your voice, or your drums. Our Sunday jam sessions welcome 
                musicians from all over the world. No sign-up needed — just show up and play.
              </p>
            </div>
          </motion.div>

          {/* Schedule */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 md:p-8"
          >
            <h3 className="font-display text-2xl text-primary text-glow-green mb-6 text-center flex items-center justify-center gap-2">
              <Mic className="w-5 h-5" /> Weekly Schedule
            </h3>
            <div className="space-y-3">
              {schedule.map((item) => (
                <div key={item.day} className="flex items-start justify-between py-3 border-b border-border/30 last:border-0 gap-4">
                  <div className="flex-1">
                    <span className="font-display text-secondary">{item.day}</span>
                    <p className="text-sm text-foreground">{item.event}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <span className="text-sm text-primary font-medium whitespace-nowrap">{item.time}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MusicSection;
