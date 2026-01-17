import Section from "../layout/Section";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import CollectionCard from "../ui/CollectionCard";
import { collections } from "../../data/collections";

export default function Collections() {
  return (
    <Section id="collections">
      <Container>
        <SectionTitle
          eyebrow="Collections"
          title="Curated Furniture Series"
          description="Our collections are thoughtfully crafted to bring character and elegance into your spaces."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {collections.map((item) => (
            <CollectionCard
              key={item.id}
              title={item.title}
              description={item.description}
              image={item.image}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
