import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import heroVideo from "@/assets/hero-video.mp4";

const Equalizer = () => (
  <div className="flex items-end gap-1 h-8">
    {[...Array(5)].map((_, i) => (
      <div key={i} className="eq-bar" style={{ animationDelay: `${i * 0.15}s` }} />
    ))}
  </div>
);

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={heroBg}
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/60" />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-6"
        >
          <Equalizer />

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display leading-tight max-w-4xl">
            <span className="gradient-reggae-text">Good vibes.</span>{" "}
            <span className="text-foreground">Great music.</span>
            <br />
            <span className="text-secondary text-glow-yellow">Caribbean soul</span>{" "}
            <span className="text-foreground/80">in the heart of Pattaya.</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg md:text-xl text-muted-foreground max-w-xl"
          >
            Island rhythms meet nightlife.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mt-4"
          >
            <Button variant="glow" size="lg" asChild>
              <Link to="/contact">Visit Us</Link>
            </Button>
            <Button variant="glow-outline" size="lg" asChild>
              <Link to="/events">Events</Link>
            </Button>
            <Button variant="glow-yellow" size="lg" asChild>
              <Link to="/events">Book a Party</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating palm silhouette */}
      <div className="absolute bottom-0 left-0 text-7xl opacity-20 float-animation pointer-events-none select-none">
        🌴
      </div>
      <div className="absolute top-20 right-10 text-5xl opacity-10 float-animation pointer-events-none select-none" style={{ animationDelay: "2s" }}>
        🌿
      </div>
    </section>
  );
};

export default Hero;
