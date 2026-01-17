interface TestimonialCardProps {
  name: string;
  role: string;
  message: string;
  index: number;
}

export default function TestimonialCard({
  name,
  role,
  message,
  index,
}: TestimonialCardProps) {
  const opacity = 1 - index * 0.15;
  const safeOpacity = opacity < 0.3 ? 0.3 : opacity;

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 mb-6 bg-white rounded-md shadow-md"
      style={{ opacity: safeOpacity }}
    >
      {/* LEFT - Name & Role */}
      <div className="flex flex-col justify-center md:col-span-1">
        <p className="font-bold text-brown-dark">{name}</p>
        <p className="text-sm text-brown-light">{role}</p>
      </div>

      {/* RIGHT - Message */}
      <div className="md:col-span-2 flex items-center">
        <p className="text-brown-dark italic">"{message}"</p>
      </div>
    </div>
  );
}
