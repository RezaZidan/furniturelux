import { motion, useAnimation, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import Section from "../layout/Section";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import { categories } from "../../data/categories";

export default function Categories() {
  return (
    <Section id="categories">
      <Container>
        <SectionTitle
          eyebrow="Categories"
          title="Explore Our Furniture Range"
          description="Carefully curated categories to match every modern interior."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">
          {categories.map((item) => (
            <CategoryCardAnimated
              key={item.id}
              id={item.id}
              name={item.name}
              image={item.image}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}

// Animated Category Card with scroll effect
function CategoryCardAnimated({
  id,
  name,
  image,
}: {
  id: string;
  name: string;
  image: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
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
      className="relative overflow-hidden group cursor-pointer rounded-xl shadow-lg"
      whileHover={{ scale: 1.03 }}
    >
      {/* IMAGE */}
      <motion.img
        src={image}
        alt={name}
        className="w-full h-[380px] object-cover transition-transform duration-700"
        whileHover={{ scale: 1.05 }}
      />

      {/* CATEGORY NAME */}
      <div className="absolute top-6 left-6 z-10">
        <h3 className="font-heading text-2xl text-white font-bold drop-shadow-lg">
          {name}
        </h3>
      </div>

      {/* NUMBER BADGE */}
      <motion.div
        className="absolute bottom-0 left-0 bg-white px-5 py-3 rounded-tr-[25px] rounded-bl-[1px] flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
      >
        <span className="font-heading text-xl text-brown-dark font-semibold">
          {id}
        </span>
      </motion.div>

      {/* OVERLAY */}
      <motion.div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
    </motion.div>
  );
}
