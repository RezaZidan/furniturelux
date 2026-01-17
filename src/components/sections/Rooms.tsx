import Section from "../layout/Section";
import Container from "../layout/Container";
import SectionTitle from "../ui/SectionTitle";
import RoomCard from "../ui/RoomCard";
import { rooms } from "../../data/rooms";

export default function Rooms() {
  return (
    <Section id="rooms">
      <Container>
        <SectionTitle
          eyebrow="Rooms"
          title="Furniture in Real Living Spaces"
          description="See how our pieces elevate interiors through thoughtful design."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 ">
          {rooms.map((item) => (
            <RoomCard
              key={item.id}
              room={item.room}
              roomImage={item.roomImage}
              product={item.product}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
