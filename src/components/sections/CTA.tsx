import { motion } from "framer-motion";
import { ctaData } from "../../data/cta";

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative w-full h-[600px] flex items-center justify-center text-center"
      style={{
        backgroundImage: `url(${ctaData.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div> {/* overlay */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-white max-w-2xl"
      >
        <h2 className="font-heading text-4xl md:text-5xl mb-4">
          {ctaData.title}
        </h2>
        <p className="text-lg md:text-xl mb-8">{ctaData.subtitle}</p>

        <div className="flex justify-center gap-6 flex-wrap">
          {ctaData.buttons.map((btn) => (
            <a
              key={btn.label}
              href={btn.link}
              className="px-6 py-3 bg-white text-brown-dark font-semibold rounded-md hover:bg-brown-dark hover:text-white transition-colors duration-300"
            >
              {btn.label}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
