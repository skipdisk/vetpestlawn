import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// Imported (not /public) so Vite hashes + fingerprints them for cache-busting.
import imgTruck from "../assets/gallery/img-1.jpg";
import imgSeeder from "../assets/gallery/img-2.jpg";
import imgAerator from "../assets/gallery/img-3.jpg";
import imgTrap from "../assets/gallery/img-4.jpg";
import imgTopsoil from "../assets/gallery/img-5.jpg";

// ponytail: the calibration knob. Every gallery photo gets these two layers so
// mismatched phone shots read as one set. Tune, don't rewrite:
//   FILTER — pull saturation down, push contrast/brightness up a hair.
//   TINT   — mix-blend-color keeps the photo's luminosity but borrows the
//            overlay's hue, which is what actually unifies color temperature.
// Too flat? drop TINT to /8. Still mismatched? saturate-[0.75] contrast-[1.14].
const PHOTO_FILTER = "saturate-[0.85] contrast-[1.08] brightness-[1.03]";
const PHOTO_TINT = "bg-usa-blue/15 mix-blend-color";

type Item = { id: string; title: string; src: string };

// Local imports are our own photos; the rest are licensed stock standing in
// until there are real job shots. Ordered to interleave tall/wide so the
// masonry columns end up roughly level.
const items: Item[] = [
  { id: "licensed", title: "Licensed & Insured", src: imgTruck },
  { id: "pest", title: "Pest Control", src: "https://images.unsplash.com/photo-1581578017093-cd30fce4eeb7?q=80&w=1000&auto=format" },
  { id: "turf", title: "Healthy Turf", src: "https://images.unsplash.com/photo-1527837730880-e99d8cfe46a8?q=80&w=1000&auto=format" },
  { id: "wildlife", title: "Wildlife Removal", src: imgTrap },
  { id: "topsoil", title: "Lawn Enriched Top Soil", src: imgTopsoil },
  { id: "weeds", title: "Weed Control", src: "https://images.unsplash.com/photo-1714608578706-0f1ac2543f59?q=80&w=1000&auto=format" },
  { id: "mosquito", title: "Mosquito Control", src: "https://images.unsplash.com/photo-1635496471665-4e67e0e87399?q=80&w=1000&auto=format" },
  { id: "overseed", title: "Overseeding", src: imgSeeder },
  { id: "wasp", title: "Wasp Removal", src: "https://images.unsplash.com/photo-1640095992664-156041499c5f?q=80&w=1000&auto=format" },
  { id: "aerate", title: "Core Aeration", src: imgAerator },
];

export function Gallery() {
  const [selected, setSelected] = useState<Item | null>(null);
  const [broken, setBroken] = useState<Set<string>>(new Set());

  // Native <dialog> would give Escape + focus trap for free, but it renders in
  // the top layer and kills the layoutId morph. Manual Escape it is.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section
      id="gallery"
      className="py-24 px-6 md:px-12 2xl:px-24 text-white relative border-t border-navy-800"
    >
      <div className="flex justify-between items-end mb-12 max-w-6xl mx-auto">
        <div>
          <h2 className="text-4xl md:text-5xl font-serif tracking-tight">
            What We Treat
          </h2>
          <p className="text-neutral-300 mt-3 text-sm uppercase tracking-widest">
            Pest control &amp; lawn care across Central Texas
          </p>
        </div>
        <a
          href="tel:2109024580"
          className="hidden md:inline-block border border-usa-red text-usa-red px-8 py-3 text-xs uppercase tracking-widest hover:bg-usa-red hover:text-white transition-all"
        >
          Get a Free Quote
        </a>
      </div>

      {/* CSS columns = masonry with zero JS. Mixed aspect ratios just work. */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 max-w-6xl mx-auto">
        {items.map((item) => (
          <motion.button
            key={item.id}
            layoutId={item.id}
            onClick={() => setSelected(item)}
            aria-label={`View ${item.title}`}
            className="break-inside-avoid mb-4 w-full bg-navy-900 relative isolate group overflow-hidden block cursor-pointer"
          >
            {broken.has(item.id) ? (
              <div className="w-full aspect-[4/3] bg-navy-800 flex items-center justify-center text-xs uppercase tracking-widest text-neutral-400">
                Image unavailable
              </div>
            ) : (
              <>
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  onError={() =>
                    setBroken((prev) => new Set(prev).add(item.id))
                  }
                  className={`w-full h-auto block transition-transform duration-700 group-hover:scale-105 ${PHOTO_FILTER}`}
                />
                <div
                  className={`absolute inset-0 pointer-events-none ${PHOTO_TINT}`}
                />
              </>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-5 font-bold uppercase tracking-widest text-xl">
              {item.title}
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-navy-950/95 backdrop-blur-sm cursor-pointer"
            />

            {/* Sizes to the image instead of forcing 16:9 — portraits stay portrait. */}
            <motion.div
              layoutId={selected.id}
              className="relative z-10 isolate bg-navy-900 overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute top-4 right-4 z-20 text-white/60 hover:text-white transition-colors bg-navy-950/60 p-2 rounded-full backdrop-blur-md"
              >
                <X size={28} />
              </button>

              <img
                src={selected.src}
                alt={selected.title}
                className={`block max-w-[88vw] max-h-[82vh] w-auto h-auto ${PHOTO_FILTER}`}
              />
              <div
                className={`absolute inset-0 pointer-events-none ${PHOTO_TINT}`}
              />

              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-navy-950/90 to-transparent pointer-events-none">
                <h3 className="font-bold uppercase tracking-widest text-3xl">
                  {selected.title}
                </h3>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
