import { footerData } from "../../data/footer";
import { FiInstagram, FiFacebook } from "react-icons/fi";

export default function Footer() {
  const getIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case "instagram":
        return <FiInstagram size={20} />;
      case "facebook":
        return <FiFacebook size={20} />;
      default:
        return null;
    }
  };

  return (
    <footer className="bg-brown-dark text-white py-12">
      <div className="container mx-auto px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Social Media */}
        <div className="flex gap-6">
          {footerData.socials.map((social) => (
            <a
              key={social.name}
              href={social.link}
              className="hover:text-brown-light transition-colors duration-300"
            >
              {getIcon(social.name)}
            </a>
          ))}
        </div>

        {/* Contact */}
        <div className="text-center md:text-right">
          <p>{footerData.contact.email}</p>
          <p>{footerData.contact.phone}</p>
        </div>
      </div>

      <div className="mt-8 text-center text-sm text-white/70">
        {footerData.copyright}
      </div>
    </footer>
  );
}
