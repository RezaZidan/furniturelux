import { motion } from "framer-motion";

interface CategoryCardProps {
  id: string;
  name: string;
  image: string;
}

export default function CategoryCard({ id, name, image }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden group"
    >
      {/* IMAGE */}
      <img
        src={image}
        alt={name}
        className="w-full h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* CATEGORY NAME (TOP) */}
      <div className="absolute top-6 left-6 z-10">
        <h3 className="font-heading text-2xl text-brown font-bold drop-shadow-lg">
          {name}
        </h3>
      </div>

      {/* NUMBER BADGE (BOTTOM LEFT) */}
      <div className="absolute bottom-0 left-0 bg-white px-5 py-3 rounded-tr-xl rounded-bl-[1px]">
        <span className="font-heading text-xl text-brown-dark font-semibold">
          {id}
        </span>
      </div>

      {/* OVERLAY (SUBTLE) */}
      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}
