import { useLocation } from "react-router-dom";

export const NavBar = ({ isOpen }) => {
  const location = useLocation();
  const isHome = location.pathname == "/";

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "FAQs", href: "#" },
    { label: "About", href: "#" },
    { label: "Resources", href: "#" },
  ];
  return (
    <nav className={`${isOpen ? "nav active" : "nav"}`}>
      <ul className="flex gap-6">
        {navLinks.map((link, index) => (
          <li
            key={index}
            className={`${isHome ? "text-white" : "text-gray-800"}`}
          >
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
