import { motion } from "framer-motion";
import Button from "../ui/Button";
import HeroSidebar from "../layout/HeroSidebar";
import HeroProductCard from "../ui/HeroProductCard";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image dengan space */}
      <div
        className="absolute top-4 left-4 right-4 bottom-0 bg-cover bg-center rounded-xl shadow-lg"
        style={{
          backgroundImage:
            "url('https://www.kingliving.com.au/pub/media/catalog/product/a/u/aura_armchair.jpg')",
        }}
      />

      {/* Overlay */}
      <div className="absolute top-4 left-4 right-4 bottom-0 bg-gradient-to-r from-white/80 to-white/20 rounded-xl" />

      {/* Sidebar */}
      <HeroSidebar />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-xl ml-16">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-5xl md:text-6xl text-brown-dark leading-tight"
          >
            Crafted Furniture
            <br />
            for Timeless Living
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-6 text-brown-light"
          >
            Discover premium furniture designed with elegance, comfort, and
            lasting quality for modern spaces.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-10 flex gap-6"
          >
            <Button>Shop Now</Button>
            <Button variant="outline">About Us</Button>
          </motion.div>
        </div>
      </div>

      {/* Floating Product */}
      <HeroProductCard />
    </section>
  );
}
