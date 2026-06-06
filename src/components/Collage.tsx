import {
  motion,
  useTransform,
  MotionValue,
  AnimatePresence,
} from "framer-motion";
import { useState } from "react";

interface CollageProps {
  scrollYProgress: MotionValue<number>;
}

const initialImages = [
  {
    src: "https://images.unsplash.com/photo-1527837730880-e99d8cfe46a8?q=80&w=784&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Lawn Treatment",
    id: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1640095992664-156041499c5f?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Pest Control",
    id: 2,
  },
  {
    src: "https://images.unsplash.com/photo-1731259240474-5370d9ca53ba?q=80&w=658&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Healthy Landscape",
    id: 3,
  },
];

export function Collage({ scrollYProgress }: CollageProps) {
  const [images, setImages] = useState(initialImages);

  const moveToEnd = (from: number) => {
    setImages((prev) => {
      const newImages = [...prev];
      const item = newImages.splice(from, 1)[0];
      newImages.push(item);
      return newImages;
    });
  };

  // Define transforms for the 3 positions (Front, Middle, Back)
  const y0 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const r0 = useTransform(scrollYProgress, [0, 1], [-3, -15]);
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const r1 = useTransform(scrollYProgress, [0, 1], [3, 10]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const r2 = useTransform(scrollYProgress, [0, 1], [-2, 5]);

  const transforms = [
    { y: y0, rotate: r0, zIndex: 30, scale: 1 },
    { y: y1, rotate: r1, zIndex: 20, scale: 0.95 },
    { y: y2, rotate: r2, zIndex: 10, scale: 0.9 },
  ];

  return (
    <div className="relative w-full max-w-md 2xl:max-w-xl aspect-[3/4] md:mr-12 perspective-1000">
      <AnimatePresence initial={false} mode="popLayout">
        {images.map((img, index) => {
          const transform = transforms[index] || transforms[2];

          return (
            <motion.div
              key={img.id}
              layoutId={`collage-${img.id}`}
              onClick={() => {
                if (index === 0) moveToEnd(0);
              }}
              style={{
                y: transform.y,
                rotate: transform.rotate,
                zIndex: transform.zIndex,
              }}
              animate={{
                scale: transform.scale,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
                layout: { duration: 0.3 },
              }}
              className={`absolute w-3/4 aspect-[3/4] bg-navy-800 border-4 border-navy-950/60 shadow-2xl overflow-hidden cursor-pointer will-change-transform
                ${index === 0 ? "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hover:scale-[1.02]" : ""}
                ${index === 1 ? "bottom-10 left-10 w-2/3 origin-bottom-left" : ""}
                ${index === 2 ? "top-10 right-0 w-2/3 origin-bottom-right" : ""}
              `}
              initial={false}
            >
              <motion.img
                src={img.src}
                alt={img.alt}
                // @ts-ignore - fetchPriority is valid but not yet in all React types
                fetchPriority={index === 0 ? "high" : "auto"}
                loading={index === 0 ? "eager" : "lazy"}
                className={`w-full h-full object-cover transition-all duration-500 ${index === 0 ? "grayscale-0" : "grayscale opacity-60"}`}
                layout
              />
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Click hint */}
      <motion.div
        style={{ opacity: useTransform(scrollYProgress, [0, 0.2], [1, 0]) }}
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs uppercase tracking-widest text-neutral-300 pointer-events-none"
      >
        Click to flip
      </motion.div>
    </div>
  );
}
