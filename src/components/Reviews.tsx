import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Gautam Shroff",
    text: "Brilliant owners, manager, bartender and staff.",
    rating: 5,
  },
  {
    name: "Ankitkunal Rathore",
    text: "Everything is good here food, pool, tables and the cashier is very pretty here.",
    rating: 5,
  },
  {
    name: "Jan Jenda",
    text: "If you want to have a beer and play pool in peace, this is the place.",
    rating: 4,
  },
];

const Reviews = () => {
  return (
    <section id="reviews" className="section-padding relative">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-display gradient-reggae-text mb-4">
            What People Say
          </h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl font-display text-foreground">4.2</span>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4].map((s) => (
                <Star key={s} className="w-5 h-5 fill-secondary text-secondary" />
              ))}
              <Star className="w-5 h-5 text-secondary fill-secondary/30" />
            </div>
            <span className="text-muted-foreground text-sm">· 21 Google reviews</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 relative"
            >
              <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: review.rating }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-foreground/90 mb-4 italic">"{review.text}"</p>
              <p className="text-sm font-medium text-muted-foreground">— {review.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
