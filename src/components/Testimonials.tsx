import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "John D.",
    review:
      "VetPestLawn completely eliminated our scorpion problem. Haven't seen one in months. The monthly service gives us total peace of mind.",
    location: "New Braunfels",
  },
  {
    name: "Amanda S.",
    review:
      "Our lawn has never looked better! The weed control program transformed our yard from an embarrassment to the best on the block.",
    location: "Canyon Lake",
  },
  {
    name: "Mark T.",
    review:
      "We tried multiple pest companies before VetPestLawn. The difference is night and day — professional, thorough, and fairly priced.",
    location: "San Marcos",
  },
  {
    name: "Linda P.",
    review:
      "The bundle deal is unbeatable. Pest control AND weed management for $75/month? Sign us up. Best investment for our property.",
    location: "Seguin",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 px-6 md:px-12 text-white relative"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 border-b border-navy-700 pb-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif tracking-tight mb-2">
              Client Reviews
            </h2>
            <div className="flex gap-1 text-yellow-500">
              {[...Array(5)].map((_, index) => (
                <Star key={index} size={20} fill="currentColor" />
              ))}
              <span className="text-white text-sm ml-2 self-center font-bold">
                5.0 on Google
              </span>
            </div>
          </div>

          <div className="text-right mt-6 md:mt-0">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-white/20 px-6 py-3 text-xs uppercase tracking-widest hover:bg-white hover:text-navy-950 transition-all"
            >
              Write a Review
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-navy-900 border border-navy-700 p-8 hover:border-usa-red/30 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6 text-yellow-500">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-lg font-light leading-relaxed mb-8">
                  "{t.review}"
                </p>
              </div>
              <div>
                <p className="font-bold tracking-wide">{t.name}</p>
                <p className="text-xs text-neutral-300 uppercase tracking-widest mt-1">
                  {t.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
