import Section from "../layout/Section";
import Container from "../layout/Container";
import { testimonials } from "../../data/testimonials";
import TestimonialCard from "../ui/TestimonialCard";

export default function Testimonials() {
  return (
    <Section id="testimonials" className="bg-gray-50">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* LEFT: Photo */}
          <div className="relative h-auto flex items-center justify-center overflow-hidden rounded-md shadow-lg">
            <img
              src="https://img.freepik.com/free-photo/high-angle-old-book-leaf_23-2149678960.jpg?semt=ais_hybrid&w=740&q=80"
              alt="Testimonial Lifestyle"
              className="w-full h-[500px] object-cover rounded-md"
            />
          </div>

          {/* RIGHT: Testimonials scrollable but scrollbar hidden */}
          <div
            className="
              flex flex-col h-[500px] overflow-y-auto pr-2
              scrollbar-none
            "
          >
            {testimonials.map((item, idx) => (
              <TestimonialCard
                key={item.id}
                name={item.name}
                role={item.role}
                message={item.message}
                index={idx}
              />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
