const menus = ["Home", "About", "Categories", "Rooms", "Products", "Contact"];

export default function HeroSidebar() {
  return (
    <div className="absolute top-4 right-4 z-20">
      <div className="bg-white backdrop-blur-md px-4 py-6 flex flex-col items-center gap-4 shadow-sm rounded-tr-[10px]  rounded-bl-xl">
        {/* LOGO */}
        <span className="font-heading text-xl mb-4">LUXORA</span>

        {/* NAV MENU VERTICAL */}
        <nav className="flex flex-col gap-3 text-sm text-brown-light">
          {menus.map((item) => (
            <a
              key={item}
              href="#"
              className="hover:text-brown-dark transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
