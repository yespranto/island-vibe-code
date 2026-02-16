import { motion } from "framer-motion";
import { Beer, Wine, Clock } from "lucide-react";

const drinks = [
  { name: "Island Sunset", desc: "Rum, mango, passion fruit, lime", price: "฿199", type: "cocktail" },
  { name: "Reggae Punch", desc: "Dark rum, pineapple, coconut cream", price: "฿229", type: "cocktail" },
  { name: "Jamaican Mule", desc: "Rum, ginger beer, lime, mint", price: "฿179", type: "cocktail" },
  { name: "Rasta Colada", desc: "Triple rum blend, coconut, cream", price: "฿249", type: "cocktail" },
  { name: "Chang Draft", desc: "Ice cold Thai lager", price: "฿89", type: "beer" },
  { name: "Red Stripe", desc: "Jamaican lager import", price: "฿159", type: "beer" },
  { name: "Sailor Jerry Rum", desc: "Spiced rum, neat or mixed", price: "฿149", type: "rum" },
  { name: "Appleton Estate", desc: "Premium Jamaican rum", price: "฿199", type: "rum" },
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
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 text-secondary">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">Happy Hour: 5 PM – 8 PM Daily</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {drinks.map((drink, i) => (
            <motion.div
              key={drink.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-5 hover:border-primary/40 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Subtle glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
              
              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  {drink.type === "beer" ? (
                    <Beer className="w-4 h-4 text-secondary" />
                  ) : (
                    <Wine className="w-4 h-4 text-accent" />
                  )}
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">{drink.type}</span>
                </div>
                <h3 className="font-display text-lg text-foreground mb-1">{drink.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{drink.desc}</p>
                <p className="font-display text-xl text-primary text-glow-green">{drink.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Drinks;
