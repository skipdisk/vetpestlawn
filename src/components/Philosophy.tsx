import { useState } from "react";
import { motion } from "framer-motion";

const stats = [
  { label: "Rating", value: 5.0, suffix: "" },
  { label: "Years Exp", value: 10, suffix: "+" },
  { label: "Properties", value: 100, suffix: "+" },
  { label: "Satisfaction", value: 100, suffix: "%" },
];

export function Philosophy() {
  return (
    <section
      id="philosophy"
      className="py-24 px-6 md:px-12 text-white border-t border-navy-800 relative"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: false }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-300 mb-6">
          Veteran Owned & Operated
        </h2>
        <h3 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
          "Expert pest management and lawn care built on integrity, discipline,
          and genuine service."
        </h3>
        <p className="text-slate-400 text-lg leading-relaxed mb-12">
          VetPestLawn was founded by a veteran with a mission: deliver
          dependable pest control and lawn care that Central Texas families can
          count on. We bring the same discipline and attention to detail from
          military service to every property we treat. Serving New Braunfels,
          Canyon Lake, Seguin, and San Marcos with pride.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <StatItem key={index} stat={stat} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function StatItem({
  stat,
  index,
}: {
  stat: { label: string; value: number; suffix: string };
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: false }}
      className="border border-navy-700 p-4 rounded-full aspect-square flex flex-col justify-center items-center hover:border-usa-red/40 transition-colors"
    >
      <span className="text-2xl font-bold block flex items-center justify-center">
        <AnimatedCounter from={0} to={stat.value} duration={1.5} />
        {stat.suffix}
      </span>
      <span className="text-xs text-neutral-300 uppercase">{stat.label}</span>
    </motion.div>
  );
}

function AnimatedCounter({
  from,
  to,
  duration,
}: {
  from: number;
  to: number;
  duration: number;
}) {
  const [count, setCount] = useState(from);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false }}
      onViewportEnter={() => {
        let startTimestamp: number | null = null;
        const step = (timestamp: number) => {
          if (!startTimestamp) startTimestamp = timestamp;
          const progress = Math.min(
            (timestamp - startTimestamp) / (duration * 1000),
            1,
          );
          const ease = 1 - Math.pow(1 - progress, 4);
          const current = from + (to - from) * ease;
          setCount(current);

          if (progress < 1) {
            window.requestAnimationFrame(step);
          }
        };
        window.requestAnimationFrame(step);
      }}
    >
      {to % 1 !== 0 || to === 5 ? count.toFixed(1) : Math.floor(count)}
    </motion.span>
  );
}
