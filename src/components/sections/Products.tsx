import Section from "../layout/Section";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import ProductCard from "../ui/ProductCard";
import { products } from "../../data/products";

export default function Products() {
  return (
    <Section id="products">
      <Container>
        <SectionTitle
          eyebrow="Products"
          title="Featured Furniture Collection"
          description="A selection of our most refined designs, crafted for modern living."
        />

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-10">
          {products.map((item) => (
            <ProductCard
              key={item.id}
              name={item.name}
              price={item.price}
              image={item.image}
              category={item.category}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
