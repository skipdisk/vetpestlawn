import { motion } from "framer-motion";
import { Bug, Leaf, Shield, Zap } from "lucide-react";

const services = [
  {
    name: "Scorpion & Spider Treatments",
    description:
      "Targeted treatments to eliminate scorpions and spiders from your property.",
    icon: Bug,
  },
  {
    name: "Termite Control",
    description:
      "Comprehensive termite inspections and treatment plans to protect your home.",
    icon: Shield,
  },
  {
    name: "Lawn Grub Control",
    description:
      "Eliminate destructive grubs before they damage your lawn's root system.",
    icon: Leaf,
  },
  {
    name: "Lawn Fungus Treatment",
    description:
      "Diagnose and treat lawn fungus to restore your yard's health and appearance.",
    icon: Leaf,
  },
  {
    name: "Wasp Treatment & Removal",
    description:
      "Safe removal of wasp nests and preventative treatments around your property.",
    icon: Zap,
  },
  {
    name: "Mosquito Control",
    description:
      "Reduce mosquito populations with barrier sprays and breeding site elimination.",
    icon: Bug,
  },
  {
    name: "Flea Treatments",
    description: "Interior and exterior flea treatments for lasting relief.",
    icon: Bug,
  },
  {
    name: "Fertilization & Weed Control",
    description:
      "Pre-emergent and post-emergent applications to keep your lawn lush and weed-free.",
    icon: Leaf,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 px-6 md:px-12 text-white relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: false }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-serif mb-4 text-center tracking-tight">
          Our Services
        </h2>
        <p className="text-center text-neutral-300 mb-16 max-w-2xl mx-auto">
          Comprehensive pest control and lawn care solutions tailored to Central
          Texas properties.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((service, index) => (
            <ServiceCard key={service.name} service={service} index={index} />
          ))}
        </div>

        <div className="mt-16 text-center flex flex-col gap-6 items-center">
          <p className="text-neutral-300 text-sm uppercase tracking-widest">
            Pre-emergent & post-emergent applications available
          </p>
          <a
            href="tel:2109024580"
            className="inline-block border border-usa-red text-usa-red px-12 py-4 text-sm uppercase tracking-widest hover:bg-usa-red hover:text-white transition-all"
          >
            Get a Free Quote
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: { name: string; description: string; icon: any };
  index: number;
}) {
  const Icon = service.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      viewport={{ once: true }}
      className="group border border-navy-700 p-6 hover:border-usa-red/40 transition-all duration-300 hover:bg-usa-red/5 flex gap-4 items-start"
    >
      <div className="mt-1 p-2 border border-navy-700 group-hover:border-usa-red/40 transition-colors">
        <Icon
          size={20}
          className="text-neutral-300 group-hover:text-usa-red transition-colors"
        />
      </div>
      <div>
        <h3 className="text-lg font-medium tracking-wide group-hover:text-usa-red-light transition-colors">
          {service.name}
        </h3>
        <p className="text-sm text-neutral-300 mt-1">{service.description}</p>
      </div>
    </motion.div>
  );
}
