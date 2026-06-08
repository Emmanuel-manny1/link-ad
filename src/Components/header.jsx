import { NavBar } from "./navbar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const isHome = location.pathname == "/";

  useEffect(() => {
    const handleScroll = () => {
      setAtTop(window.scrollY === 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`header justify-between w-full px-10! ${!atTop && isHome ? "bg-[#4c4c4c]" : "bg-transparent"}`}
    >
      <Link to="/">
        <img src="/images/AD-LINK.png" />
      </Link>
      <NavBar isOpen={isOpen} />

      <div className="mt-3 space-y-5">
        <Link to="/login" className="log-btn">
          Login
        </Link>
        <Link to="/roles" className="get-started">
          Get Started
        </Link>
      </div>

      <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "x" : "☰"}
      </div>
    </header>
  );
};
