import { motion, useAnimation, useInView } from "framer-motion";
import { useRef, useEffect } from "react";

interface CollectionCardProps {
  title: string;
  description: string;
  image: string;
}

export default function CollectionCard({
  title,
  description,
  image,
}: CollectionCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) {
      controls.start({ opacity: 1, y: 0, scale: 1 });
    } else {
      controls.start({ opacity: 0, y: 40, scale: 0.98 });
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative overflow-hidden group rounded-md shadow-lg"
    >
      {/* IMAGE */}
      <motion.img
        src={image}
        alt={title}
        className="w-full h-[400px] object-cover"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.7 }}
        style={{ willChange: "transform" }}
      />

      {/* OVERLAY */}
      <motion.div
        className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="p-6">
          <motion.h3
            className="font-heading text-2xl text-white"
            initial={{ y: 20, opacity: 0 }}
            whileHover={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {title}
          </motion.h3>
          <motion.p
            className="text-white/80 text-sm mt-1"
            initial={{ y: 20, opacity: 0 }}
            whileHover={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {description}
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}
