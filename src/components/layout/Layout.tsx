import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-ivory text-brown-dark overflow-x-hidden">{children}</div>
  );
}
