import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "General Pest Control",
    price: "$75",
    period: "per treatment",
    features: [
      "Scorpion & spider treatments",
      "Termite inspections",
      "Wasp treatment & removal",
      "Interior & exterior application",
      "One-time or as-needed",
    ],
    cta: "Book a Treatment",
    highlighted: false,
  },
  {
    name: "Flea & Mosquito",
    price: "$85",
    period: "per treatment",
    features: [
      "Interior & exterior flea treatments",
      "Mosquito barrier spray",
      "Breeding site elimination",
      "Yard perimeter coverage",
      "One-time or as-needed",
    ],
    cta: "Book a Treatment",
    highlighted: false,
  },
  {
    name: "Weed Treatment",
    price: "$45+",
    period: "starting at",
    features: [
      "Pre-emergent applications",
      "Post-emergent applications",
      "Weed identification",
      "Lawn health assessment",
      "Priced by lawn size",
    ],
    cta: "Get a Quote",
    highlighted: false,
  },
  {
    name: "Monthly Complete",
    price: "$75",
    period: "/month",
    badge: "Best Package Deal",
    features: [
      "Everything in Pest Control",
      "Everything in Weed Treatment",
      "Fertilization program",
      "Scheduled monthly service",
      "No long-term contract",
    ],
    cta: "Get the Bundle",
    highlighted: true,
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24 px-6 md:px-12 text-white relative border-t border-navy-800"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: false }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-serif mb-4 text-center tracking-tight">
          Simple, Transparent Pricing
        </h2>
        <p className="text-center text-neutral-300 mb-16 max-w-2xl mx-auto">
          No hidden fees. No long-term contracts. Just reliable protection for
          your home and lawn.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className={`relative border p-6 flex flex-col transition-all duration-300 ${
                plan.highlighted
                  ? "border-usa-red/60 bg-usa-red/5 scale-[1.02] lg:scale-[1.04]"
                  : "border-navy-700 hover:border-navy-600"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-usa-red text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 whitespace-nowrap flex items-center gap-1">
                  <Star size={10} fill="currentColor" /> {plan.badge}
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-300 mb-4">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-neutral-300 text-sm">
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-slate-300"
                  >
                    <Check
                      size={16}
                      className={`mt-0.5 shrink-0 ${
                        plan.highlighted ? "text-usa-red" : "text-neutral-300"
                      }`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="tel:2109024580"
                className={`block text-center py-4 text-sm font-bold uppercase tracking-widest transition-all ${
                  plan.highlighted
                    ? "bg-usa-red text-white hover:bg-usa-red-light"
                    : "border border-white/20 text-white hover:bg-white hover:text-navy-950"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-neutral-400 text-xs mt-8 uppercase tracking-widest">
          All plans include free initial consultation
        </p>
      </motion.div>
    </section>
  );
}
