import { motion, useAnimation, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { heroProduct } from "../../data/heroProduct";

export default function HeroProductCard() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) {
      controls.start({ opacity: 1, y: 0 });
    } else {
      controls.start({ opacity: 0, y: 40 });
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.6 }}
      className="
        absolute bottom-16 right-24 z-20
        bg-gray-100
        rounded-xl
        shadow-xl
        max-w-sm
        p-4
      "
    >
      <div className="flex gap-4 items-start">
        {/* LEFT - Image */}
        <div className="flex-shrink-0">
          <img
            src={heroProduct.image}
            alt={heroProduct.name}
            className="w-28 h-28 object-cover rounded-lg"
          />
        </div>

        {/* RIGHT - Content */}
        <div className="flex flex-col justify-between h-28 flex-1 relative">
          {/* TITLE FIXED 2 LINES */}
          <h4 className="font-heading text-lg leading-snug">
            Aurora Lounge <br /> Chair
          </h4>

          {/* PRICE */}
          <motion.p
            className="absolute bottom-0 right-0 bg-transparent text-black font-semibold text-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.5 }}
          >
            {heroProduct.price}
          </motion.p>
        </div>
      </div>

      {/* SINGLE BULLET INDICATOR */}
      <div className="absolute -left-4 top-[-18px] w-5 h-5 rounded-full bg-brown-dark shadow-md"></div>
    </motion.div>
  );
}
