import { motion } from "framer-motion";

interface ProductCardProps {
  name: string;
  price: string;
  image: string;
  category: string;
}

export default function ProductCard({
  name,
  price,
  image,
  category,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ scale: 1.03 }}
      className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg"
    >
      {/* IMAGE PARALLAX */}
      <motion.img
        src={image}
        alt={name}
        className="w-full h-[420px] object-cover transition-transform duration-700"
        whileHover={{ scale: 1.05, y: -6 }}
      />

      {/* OVERLAY INFO */}
      <motion.div
        className="absolute inset-0 bg-black/20 flex items-end opacity-0 group-hover:opacity-100 transition-opacity"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="p-6">
          <p className="text-xs uppercase tracking-widest text-white/70">
            {category}
          </p>
          <h3 className="font-heading text-xl text-white">{name}</h3>
          <p className="text-sm text-white/80 mt-1">{price}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
