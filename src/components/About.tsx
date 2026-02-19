import { motion } from "framer-motion";
import { TreePalm, Users, Wind, Music, Heart, Gamepad2, Globe, Utensils } from "lucide-react";
import vibeHero from "@/assets/bar-photo-4.webp";

const features = [
  { icon: TreePalm, label: "Relaxed island atmosphere" },
  { icon: Users, label: "Friendly international crowd" },
  { icon: Wind, label: "Open-air seating" },
  { icon: Music, label: "Music that moves your soul" },
  { icon: Heart, label: "Warm Thai hospitality" },
  { icon: Gamepad2, label: "Pool tables & games" },
  { icon: Globe, label: "Travelers from everywhere" },
  { icon: Utensils, label: "Thai & Caribbean bites" },
];

const About = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display gradient-reggae-text mb-6">Our Vibe</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Your laid-back escape where island rhythms meet Pattaya nightlife. 
            A place where strangers become friends, where the music is always right, 
            and where every night feels like a Caribbean sunset party.
          </p>
        </motion.div>

        {/* Hero image banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-xl overflow-hidden mb-16 aspect-[16/7]"
        >
          <img src={vibeHero} alt="Inside Phratamnak Reggae Bar" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="font-display text-xl md:text-2xl text-foreground">
              Where every night feels like <span className="text-primary">home</span>
            </p>
          </div>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
          {features.map((feature, i) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass-card p-5 text-center hover:border-primary/40 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:glow-green transition-all duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm font-medium text-foreground">{feature.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Story section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 md:p-12 max-w-3xl mx-auto text-center"
        >
          <h3 className="font-display text-2xl text-secondary text-glow-yellow mb-4">Our Story</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Born from a love of reggae music and island culture, Phratamnak Reggae Bar opened its doors 
            on the quiet Phratamnak hill — away from the chaos of Walking Street but close enough to the action. 
            What started as a small open-air bar with a speaker and a dream has grown into one of Pattaya's 
            most beloved spots for live music, cold drinks, and genuine connection.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Whether you're a solo traveler looking for good company, a couple seeking a chill evening, 
            or a group ready to party — you'll find your place here. No pretension, no dress code, 
            just good vibes and great people.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
