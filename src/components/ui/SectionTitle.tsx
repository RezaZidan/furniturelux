interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionTitleProps) {
  return (
    <div
      className={`mb-16 ${align === "center" ? "text-center" : "text-left"}`}
    >
      {eyebrow && (
        <p className="text-sm tracking-widest uppercase text-brown-light mb-3">
          {eyebrow}
        </p>
      )}

      <h2 className="font-heading text-4xl md:text-5xl text-brown-dark">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-xl text-brown-light">{description}</p>
      )}
    </div>
  );
}
