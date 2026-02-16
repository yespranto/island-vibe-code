import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Music, Wine, PartyPopper, Camera, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageLayout from "@/components/PageLayout";
import Hero from "@/components/Hero";

const sections = [
  {
    title: "Our Vibe",
    desc: "Your laid-back escape where island rhythms meet Pattaya nightlife.",
    icon: Music,
    link: "/vibe",
    color: "text-primary",
  },
  {
    title: "Music & Entertainment",
    desc: "Live DJs, guest bands, jam nights — feel the groove every night.",
    icon: Music,
    link: "/music",
    color: "text-secondary",
  },
  {
    title: "Drinks & Specials",
    desc: "Tropical cocktails, rum specials, and ice-cold beers.",
    icon: Wine,
    link: "/drinks",
    color: "text-accent",
  },
  {
    title: "Events & Parties",
    desc: "Full moon parties, dancehall Fridays, and private bookings.",
    icon: PartyPopper,
    link: "/events",
    color: "text-secondary",
  },
  {
    title: "Gallery",
    desc: "Nights you won't forget — see the vibes in action.",
    icon: Camera,
    link: "/gallery",
    color: "text-primary",
  },
  {
    title: "Find Us",
    desc: "Come for the music. Stay for the vibes.",
    icon: MapPin,
    link: "/contact",
    color: "text-accent",
  },
];

const Index = () => {
  return (
    <PageLayout>
      <Hero />
      <div className="reggae-stripe" />

      {/* Section previews */}
      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display gradient-reggae-text mb-4">
              Explore the Bar
            </h2>
            <p className="text-muted-foreground text-lg">Everything you need to know, one click away.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={section.link}
                  className="glass-card p-6 block hover:border-primary/40 transition-all duration-300 group h-full"
                >
                  <section.icon className={`w-8 h-8 ${section.color} mb-4`} />
                  <h3 className="font-display text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                    {section.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">{section.desc}</p>
                  <span className="inline-flex items-center gap-1 text-sm text-primary font-medium group-hover:gap-2 transition-all">
                    Explore <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
