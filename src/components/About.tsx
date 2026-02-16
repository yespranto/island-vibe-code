import { motion } from "framer-motion";
import { TreePalm, Users, Wind, Music } from "lucide-react";

const features = [
  { icon: TreePalm, label: "Relaxed island atmosphere" },
  { icon: Users, label: "Friendly international crowd" },
  { icon: Wind, label: "Open-air seating" },
  { icon: Music, label: "Music that moves your soul" },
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 text-center hover:border-primary/40 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:glow-green transition-all duration-300">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <p className="font-medium text-foreground">{feature.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
