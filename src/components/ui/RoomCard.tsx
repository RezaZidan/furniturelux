import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface RoomCardProps {
  room: string;
  roomImage: string;
  product: {
    name: string;
    price: string;
    image: string;
  };
  cardPosition?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

export default function RoomCard({
  room,
  roomImage,
  product,
  cardPosition = "bottom-right",
}: RoomCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yImage = useTransform(scrollYProgress, [0, 1], [0, -30]); // image moves up 30px
  const yCard = useTransform(scrollYProgress, [0, 1], [0, 15]); // card moves down 15px

  const positionClasses = {
    "top-left": "top-6 left-6",
    "top-right": "top-6 right-6",
    "bottom-left": "bottom-6 left-6",
    "bottom-right": "bottom-6 right-6",
  };

  return (
    <motion.div
      ref={ref}
      className="relative overflow-hidden group"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      {/* ROOM IMAGE - parallax */}
      <motion.img
        style={{ y: yImage }}
        src={roomImage}
        alt={room}
        className="w-full h-[520px] sm:h-[600px] md:h-[550px] lg:h-[620px] object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* ROOM NAME */}
      <div className="absolute top-6 left-6 z-10">
        <h3 className="font-heading text-2xl text-white drop-shadow-lg">
          {room}
        </h3>
      </div>

      {/* FLOATING PRODUCT CARD - parallax */}
      <motion.div
        style={{ y: yCard }}
        className={`absolute z-10 bg-brown-dark/80 p-4 max-w-[240px] shadow-md rounded-xl transition-all duration-500 group-hover:shadow-xl ${positionClasses[cardPosition]}`}
      >
        <div className="flex gap-4 items-center">
          <div className="flex-shrink-0">
            <img
              src={product.image}
              alt={product.name}
              className="w-24 h-24 object-cover rounded-lg"
            />
          </div>
          <div className="flex flex-col justify-between h-24 flex-1 relative">
            {product.name.split(" ").length > 1 ? (
              <h4 className="font-heading text-sm text-white leading-snug">
                {product.name.split(" ").slice(0, -1).join(" ")}
                <br />
                {product.name.split(" ").slice(-1)}
              </h4>
            ) : (
              <h4 className="font-heading text-sm text-white leading-snug">
                {product.name}
              </h4>
            )}
            <p className="absolute bottom-0 right-0 text-white font-semibold text-xs">
              {product.price}
            </p>
          </div>
        </div>
      </motion.div>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-20 transition-opacity" />
    </motion.div>
  );
}
