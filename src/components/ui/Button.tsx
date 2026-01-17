interface ButtonProps {
  children: string;
  variant?: "primary" | "outline";
}

export default function Button({ children, variant = "primary" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center px-8 py-4 text-sm uppercase tracking-wider transition";

  const variants = {
    primary: "bg-brown text-white hover:bg-brown-dark",
    outline: "border border-brown text-brown hover:bg-brown hover:text-white",
  };

  return <button className={`${base} ${variants[variant]}`}>{children}</button>;
}
