import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-[5%] py-5 bg-white border-b border-[#f0f0f0] font-[Outfit,sans-serif]">
      {/* Brand Logo */}
      <Link
        to="/"
        className="font-['Playfair_Display',serif] text-3xl font-semibold text-[#d4af37] no-underline tracking-wide"
      >
        Aura Bags
      </Link>

      {/* Mobile Toggle */}
      <button
        className="md:hidden bg-transparent border-none text-2xl text-[#222] cursor-pointer p-0 flex items-center"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        ☰
      </button>

      {/* Nav Links */}
      <ul
        className={`
          md:flex md:items-center md:gap-8 md:static md:flex-row md:w-auto md:bg-transparent md:border-none md:p-0 md:shadow-none
          ${menuOpen ? "flex" : "hidden"}
          flex-col absolute top-full left-0 w-full bg-white border-b border-[#f0f0f0] py-5 gap-0 list-none m-0 p-0 shadow-sm
        `}
      >
        {[
          { to: "/", label: "Home" },
          { to: "/shop", label: "Shop" },
          { to: "/cart", label: "Cart" },
          { to: "/login", label: "Login" },
          { to: "/signup", label: "Signup" },
          { to: "/dashboard", label: "Dashboard" },
          { to: "/contact", label: "Contact" },
          { to: "/about", label: "About" },
        ].map(({ to, label }) => (
          <li key={label} className="text-center md:text-left">
            <Link
              to={to}
              onClick={() => setMenuOpen(false)}
              className="no-underline text-[#222] hover:text-[#d4af37] transition-colors duration-300 font-normal block py-2 md:py-0 px-4 md:px-0"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
