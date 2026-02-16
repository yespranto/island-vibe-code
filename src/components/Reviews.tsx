import { motion } from "framer-motion";
import { Star, Quote, ThumbsUp } from "lucide-react";

const reviews = [
  {
    name: "Gautam Shroff",
    text: "Brilliant owners, manager, bartender and staff. The atmosphere is so relaxed and welcoming. We came for one drink and stayed the whole night!",
    rating: 5,
    date: "2 months ago",
  },
  {
    name: "Ankitkunal Rathore",
    text: "Everything is good here — food, pool tables, and the staff is super friendly. Great cocktails at reasonable prices. Will definitely come back.",
    rating: 5,
    date: "3 months ago",
  },
  {
    name: "Jan Jenda",
    text: "If you want to have a beer and play pool in peace, this is the place. No hassle, no loud tourists, just good vibes and reggae music.",
    rating: 4,
    date: "1 month ago",
  },
  {
    name: "Sarah Mitchell",
    text: "Best reggae bar in Pattaya! The live music on Friday was incredible. The rum punch is dangerously good. Found my new favorite spot.",
    rating: 5,
    date: "2 weeks ago",
  },
  {
    name: "Marco Rossi",
    text: "Stumbled upon this gem on Phratamnak hill. Away from the chaos, perfect for a chill evening. The owner is a legend — knows every Bob Marley song by heart.",
    rating: 5,
    date: "3 weeks ago",
  },
  {
    name: "Yuki Tanaka",
    text: "Went for the full moon party. Amazing energy, great fire show, and the drinks kept flowing. The DJ played nothing but bangers. 10/10.",
    rating: 5,
    date: "1 month ago",
  },
];

const highlights = [
  { label: "Atmosphere", score: "4.5" },
  { label: "Service", score: "4.6" },
  { label: "Drinks", score: "4.3" },
  { label: "Music", score: "4.7" },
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
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-3xl font-display text-foreground">4.2</span>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4].map((s) => (
                <Star key={s} className="w-5 h-5 fill-secondary text-secondary" />
              ))}
              <Star className="w-5 h-5 text-secondary fill-secondary/30" />
            </div>
            <span className="text-muted-foreground text-sm">· 21 Google reviews</span>
          </div>

          {/* Rating breakdown */}
          <div className="flex flex-wrap justify-center gap-4">
            {highlights.map((h) => (
              <div key={h.label} className="glass-card px-4 py-2 flex items-center gap-2">
                <span className="text-xs text-muted-foreground">{h.label}</span>
                <span className="font-display text-sm text-primary">{h.score}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-6 relative hover:border-primary/30 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: review.rating }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-foreground/90 mb-4 italic text-sm leading-relaxed">"{review.text}"</p>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">— {review.name}</p>
                <span className="text-xs text-muted-foreground">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href="https://g.page/r/CQETLgSTjz0FEAE/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 glass-card px-6 py-3 text-primary hover:text-secondary transition-colors font-medium"
          >
            <ThumbsUp className="w-4 h-4" /> Leave us a review on Google
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;
