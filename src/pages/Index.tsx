import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Music, Wine, PartyPopper, Camera, MapPin, Star, Clock, Users, TreePalm, Flame, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageLayout from "@/components/PageLayout";
import PageTransition from "@/components/PageTransition";
import Hero from "@/components/Hero";
import barPhoto7 from "@/assets/bar-photo-7.webp";
import barPhoto3 from "@/assets/bar-photo-3.webp";
import barPhoto13 from "@/assets/bar-photo-13.webp";
import barPhoto4b from "@/assets/bar-photo-4b.webp";
import barPhoto6b from "@/assets/bar-photo-6b.webp";
import barPhoto2 from "@/assets/bar-photo-2.webp";
import barPhoto5 from "@/assets/bar-photo-5.webp";
import barPhoto8b from "@/assets/bar-photo-8b.webp";
import barPhoto10 from "@/assets/bar-photo-10.webp";
import barPhoto9b from "@/assets/bar-photo-9b.webp";
import barPhoto16 from "@/assets/bar-photo-16.webp";

const sections = [
  { title: "Our Vibe", desc: "Your laid-back escape where island rhythms meet Pattaya nightlife.", icon: TreePalm, link: "/vibe", color: "text-primary", image: barPhoto7 },
  { title: "Music & Entertainment", desc: "Live DJs, guest bands, jam nights — feel the groove every night.", icon: Music, link: "/music", color: "text-secondary", image: barPhoto6b },
  { title: "Drinks & Specials", desc: "Tropical cocktails, rum specials, and ice-cold beers.", icon: Wine, link: "/drinks", color: "text-accent", image: barPhoto3 },
  { title: "Events & Parties", desc: "Full moon parties, dancehall Fridays, and private bookings.", icon: PartyPopper, link: "/events", color: "text-secondary", image: barPhoto2 },
  { title: "Gallery", desc: "Nights you won't forget — see the vibes in action.", icon: Camera, link: "/gallery", color: "text-primary", image: barPhoto13 },
  { title: "Find Us", desc: "Come for the music. Stay for the vibes.", icon: MapPin, link: "/contact", color: "text-accent", image: barPhoto16 },
];

const featuredDrinks = [
  { name: "Island Sunset", desc: "Rum, mango, passion fruit, lime", price: "฿199" },
  { name: "Reggae Punch", desc: "Dark rum, pineapple, coconut cream", price: "฿229" },
  { name: "Jamaican Mule", desc: "Rum, ginger beer, lime, mint", price: "฿179" },
];

const quickReviews = [
  { name: "Sarah M.", text: "Best reggae bar in Pattaya! The live music on Friday was incredible.", rating: 5 },
  { name: "Marco R.", text: "Stumbled upon this gem. Away from the chaos, perfect for a chill evening.", rating: 5 },
  { name: "Yuki T.", text: "Went for the full moon party. Amazing energy and the drinks kept flowing.", rating: 5 },
];

const stats = [
  { value: "4.2★", label: "Google Rating" },
  { value: "7", label: "Nights a Week" },
  { value: "20+", label: "Rum Varieties" },
  { value: "∞", label: "Good Vibes" },
];

const Index = () => {
  return (
    <PageLayout>
      <PageTransition>
      <Hero />
      <div className="reggae-stripe" />

      {/* Stats bar */}
      <section className="py-10 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="font-display text-3xl md:text-4xl gradient-reggae-text">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="reggae-stripe" />

      {/* About preview */}
      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-xl overflow-hidden aspect-[4/3]"
            >
              <img src={barPhoto7} alt="Inside the bar" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-display gradient-reggae-text mb-4">
                More Than a Bar
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Perched on the quiet Phratamnak hill, away from the chaos of Walking Street, 
                our reggae bar is a sanctuary for music lovers, travelers, and anyone seeking 
                genuine connection over great drinks and island rhythms.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Whether you're shooting pool, vibing to a live band, or sipping rum under the stars — 
                this is where strangers become friends and every night becomes a story.
              </p>
              <Button variant="glow-outline" asChild>
                <Link to="/vibe" className="gap-2">
                  Discover Our Vibe <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured image strip */}
      <section className="px-4 pb-8">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-3 gap-3 h-48 md:h-64">
            {[barPhoto5, barPhoto9b, barPhoto8b].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl overflow-hidden"
              >
                <img src={img} alt="Bar atmosphere" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="reggae-stripe" />

      {/* Featured drinks */}
      <section className="section-padding relative">
        <div className="absolute inset-0 gradient-sunset pointer-events-none" />
        <div className="container mx-auto max-w-5xl relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-display text-accent mb-2">
                Signature Cocktails
              </h2>
              <div className="inline-flex items-center gap-2 mb-6 text-secondary">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">Happy Hour 5–8 PM · 20% off</span>
              </div>
              <div className="space-y-4 mb-6">
                {featuredDrinks.map((drink) => (
                  <div key={drink.name} className="glass-card p-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-display text-foreground flex items-center gap-2">
                        <Flame className="w-4 h-4 text-accent" /> {drink.name}
                      </h4>
                      <p className="text-xs text-muted-foreground">{drink.desc}</p>
                    </div>
                    <span className="font-display text-lg text-primary text-glow-green">{drink.price}</span>
                  </div>
                ))}
              </div>
              <Button variant="glow" asChild>
                <Link to="/drinks" className="gap-2">
                  Full Menu <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-xl overflow-hidden aspect-[4/3]"
            >
              <img src={barPhoto4b} alt="Bar counter and drinks" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      <div className="reggae-stripe" />

      {/* Tonight's music banner */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={barPhoto6b} alt="DJ at the bar" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/75 backdrop-blur-sm" />
        </div>
        <div className="relative container mx-auto max-w-5xl py-20 px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm uppercase tracking-widest text-secondary mb-3">Every night</p>
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-4">
              Live Music & <span className="text-secondary text-glow-yellow">DJ Sets</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-6">
              Reggae, dancehall, dub, ska — seven nights a week. From intimate acoustic jams to 
              full-blown dancehall parties, the music never stops.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {["Reggae", "Dancehall", "Dub", "Ska", "Roots", "Lovers Rock"].map((genre) => (
                <span key={genre} className="glass-card px-4 py-2 text-sm text-foreground font-medium">
                  {genre}
                </span>
              ))}
            </div>
            <Button variant="glow-yellow" size="lg" asChild>
              <Link to="/music" className="gap-2">
                See Full Schedule <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <div className="reggae-stripe" />

      {/* Events teaser */}
      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-xl overflow-hidden aspect-[4/3]"
            >
              <img src={barPhoto2} alt="Party at the bar" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-display text-accent mb-4">
                Unforgettable Nights
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our Full Moon Reggae Party is legendary — fire dancers, guest DJs, and tropical drink 
                specials under the moonlight. But that's just the beginning.
              </p>
              <div className="space-y-3 mb-6">
                <div className="glass-card p-3 flex items-center gap-3">
                  <PartyPopper className="w-5 h-5 text-secondary flex-shrink-0" />
                  <div>
                    <p className="text-sm font-display text-foreground">Dancehall Fridays</p>
                    <p className="text-xs text-muted-foreground">Every Friday 9 PM</p>
                  </div>
                </div>
                <div className="glass-card p-3 flex items-center gap-3">
                  <Music className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="text-sm font-display text-foreground">Live Band Night</p>
                    <p className="text-xs text-muted-foreground">Every Friday 8 PM</p>
                  </div>
                </div>
                <div className="glass-card p-3 flex items-center gap-3">
                  <Users className="w-5 h-5 text-accent flex-shrink-0" />
                  <div>
                    <p className="text-sm font-display text-foreground">Private Parties</p>
                    <p className="text-xs text-muted-foreground">Book anytime — packages from ฿2,999</p>
                  </div>
                </div>
              </div>
              <Button variant="glow-outline" asChild>
                <Link to="/events" className="gap-2">
                  All Events <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="reggae-stripe" />

      {/* Reviews preview */}
      <section className="section-padding relative">
        <div className="absolute inset-0 gradient-sunset pointer-events-none" />
        <div className="container mx-auto max-w-5xl relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-display gradient-reggae-text mb-2">
              Loved by Travelers
            </h2>
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl font-display text-foreground">4.2</span>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4].map((s) => (
                  <Star key={s} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
                <Star className="w-5 h-5 text-secondary fill-secondary/30" />
              </div>
              <span className="text-muted-foreground text-sm">on Google</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {quickReviews.map((review, i) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-5 relative"
              >
                <Quote className="w-6 h-6 text-primary/20 absolute top-3 right-3" />
                <div className="flex gap-0.5 mb-2">
                  {Array.from({ length: review.rating }).map((_, s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-sm text-foreground/90 italic mb-3">"{review.text}"</p>
                <p className="text-xs font-medium text-muted-foreground">— {review.name}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Button variant="glow-outline" asChild>
              <Link to="/vibe" className="gap-2">
                Read All Reviews <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="reggae-stripe" />

      {/* Explore grid */}
      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-display gradient-reggae-text mb-4">
              Explore the Bar
            </h2>
            <p className="text-muted-foreground text-lg">Everything you need to know, one click away.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
                  className="glass-card block hover:border-primary/40 transition-all duration-300 group h-full overflow-hidden"
                >
                  <div className="h-36 overflow-hidden">
                    <img
                      src={section.image}
                      alt={section.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <section.icon className={`w-5 h-5 ${section.color}`} />
                      <h3 className="font-display text-lg text-foreground group-hover:text-primary transition-colors">
                        {section.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{section.desc}</p>
                    <span className="inline-flex items-center gap-1 text-sm text-primary font-medium group-hover:gap-2 transition-all">
                      Explore <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={barPhoto10} alt="Reggae Bar exterior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
        </div>
        <div className="relative container mx-auto max-w-3xl py-20 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-display text-foreground mb-4">
              Your Table is <span className="text-secondary text-glow-yellow">Waiting</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
              Open daily from 4 PM. No reservations needed — just walk in and feel the rhythm.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="glow" size="lg" asChild>
                <Link to="/contact">Find Us</Link>
              </Button>
              <Button variant="glow-yellow" size="lg" asChild>
                <Link to="/events">Book a Party</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="reggae-stripe" />
      </PageTransition>
    </PageLayout>
  );
};

export default Index;
