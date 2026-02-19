import { motion } from "framer-motion";
import { Beer, Wine, Clock, Flame, Leaf } from "lucide-react";
import drinksHero from "@/assets/bar-photo-3.webp";
import drinksBeer from "@/assets/bar-photo-4b.webp";

const cocktails = [
  { name: "Island Sunset", desc: "Rum, mango, passion fruit, lime", price: "฿199" },
  { name: "Reggae Punch", desc: "Dark rum, pineapple, coconut cream", price: "฿229" },
  { name: "Jamaican Mule", desc: "Rum, ginger beer, lime, mint", price: "฿179" },
  { name: "Rasta Colada", desc: "Triple rum blend, coconut, cream", price: "฿249" },
  { name: "Caribbean Storm", desc: "Overproof rum, passion fruit, bitters", price: "฿259" },
  { name: "Tropical Haze", desc: "Vodka, blue curaçao, coconut, lime", price: "฿209" },
];

const beers = [
  { name: "Chang Draft", desc: "Ice cold Thai lager", price: "฿89" },
  { name: "Red Stripe", desc: "Jamaican lager import", price: "฿159" },
  { name: "Singha", desc: "Premium Thai pilsner", price: "฿99" },
  { name: "Leo Draft", desc: "Smooth Thai draft", price: "฿79" },
];

const rums = [
  { name: "Sailor Jerry", desc: "Spiced rum, neat or mixed", price: "฿149" },
  { name: "Appleton Estate", desc: "Premium Jamaican rum", price: "฿199" },
  { name: "Captain Morgan", desc: "Classic dark spiced rum", price: "฿139" },
  { name: "Havana Club 7yr", desc: "Aged Cuban rum, smooth sipping", price: "฿229" },
];

const Drinks = () => {
  return (
    <section id="drinks" className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-6"
        >
          <h2 className="text-3xl md:text-5xl font-display gradient-reggae-text mb-4">
            Drinks & Specials
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-4">
            From tropical cocktails to ice-cold beers and premium rums — we've got something for every taste.
          </p>
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 text-secondary">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">Happy Hour: 5 PM – 8 PM Daily · 20% off all cocktails</span>
          </div>
        </motion.div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-xl overflow-hidden mb-12 aspect-[16/7]"
        >
          <img src={drinksHero} alt="Tropical cocktails at Reggae Bar" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </motion.div>

        {/* Cocktails */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-12">
          <h3 className="font-display text-2xl text-accent mb-6 flex items-center gap-2">
            <Flame className="w-5 h-5" /> Signature Cocktails
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cocktails.map((drink, i) => (
              <motion.div
                key={drink.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-5 hover:border-primary/40 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <Wine className="w-4 h-4 text-accent" />
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">cocktail</span>
                  </div>
                  <h3 className="font-display text-lg text-foreground mb-1">{drink.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{drink.desc}</p>
                  <p className="font-display text-xl text-primary text-glow-green">{drink.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Beers & Rums side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="rounded-xl overflow-hidden mb-4 aspect-square">
              <img src={drinksBeer} alt="Cold beers at the bar" className="w-full h-full object-cover" />
            </div>
            <h3 className="font-display text-2xl text-secondary mb-4 flex items-center gap-2">
              <Beer className="w-5 h-5" /> Beers on Tap & Bottle
            </h3>
            <div className="space-y-3">
              {beers.map((drink) => (
                <div key={drink.name} className="glass-card p-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-display text-foreground">{drink.name}</h4>
                    <p className="text-xs text-muted-foreground">{drink.desc}</p>
                  </div>
                  <span className="font-display text-primary text-glow-green">{drink.price}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h3 className="font-display text-2xl text-accent mb-4 flex items-center gap-2">
              <Leaf className="w-5 h-5" /> Rum Collection
            </h3>
            <div className="space-y-3 mb-6">
              {rums.map((drink) => (
                <div key={drink.name} className="glass-card p-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-display text-foreground">{drink.name}</h4>
                    <p className="text-xs text-muted-foreground">{drink.desc}</p>
                  </div>
                  <span className="font-display text-primary text-glow-green">{drink.price}</span>
                </div>
              ))}
            </div>
            <div className="glass-card p-6 text-center">
              <p className="font-display text-lg text-secondary mb-2">🍹 Bucket Specials</p>
              <p className="text-muted-foreground text-sm">
                Share with friends! Rum buckets starting at <span className="text-primary font-display">฿399</span>. 
                Perfect for groups of 2-4.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Drinks;
