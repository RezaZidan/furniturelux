import { motion, useAnimation, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import Container from "../layout/Container";
import Section from "../layout/Section";
import { aboutData } from "../../data/about";

export default function About() {
  const imageRef = useRef(null);
  const inView = useInView(imageRef, { margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) {
      controls.start({ scale: 1, opacity: 1, y: 0 });
    } else {
      controls.start({ scale: 0.95, opacity: 0.6, y: 20 });
    }
  }, [inView, controls]);

  return (
    <Section id="about">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          {/* IMAGE */}
          <motion.div
            ref={imageRef}
            animate={controls}
            initial={{ scale: 0.95, opacity: 0.6, y: 20 }}
            transition={{ duration: 0.8 }}
            className="w-full rounded-xl overflow-hidden shadow-lg cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={aboutData.image}
              alt={aboutData.title}
              className="w-full h-full object-cover transition-transform duration-500"
            />
          </motion.div>

          {/* CONTENT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.2 } },
            }}
          >
            <motion.p
              className="uppercase tracking-widest text-sm text-brown-light mb-4"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {aboutData.eyebrow}
            </motion.p>

            <motion.h2
              className="font-heading text-4xl md:text-5xl text-brown-dark leading-tight"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {aboutData.title}
            </motion.h2>

            <motion.p
              className="mt-6 text-brown-light max-w-xl"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {aboutData.description}
            </motion.p>

            {/* HIGHLIGHTS */}
            <div className="mt-10 space-y-6">
              {aboutData.highlights.map((item) => (
                <motion.div
                  key={item.title}
                  className="border-l border-brown pl-6"
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <h4 className="font-heading text-lg text-brown-dark">
                    {item.title}
                  </h4>
                  <p className="text-brown-light text-sm mt-1">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
