import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#2c2c2c] dark:bg-[#1a1a1a] text-white pt-10 pb-5 px-[5%] mt-auto transition-colors duration-300 border-t border-transparent dark:border-[#333]">
      <div className="flex flex-wrap justify-between gap-8 mb-8">
        {/* Brand */}
        <div className="flex-1 min-w-[200px]">
          <h2 className="font-['Playfair_Display',serif] text-[#d4af37] text-xl mb-5">
            Aura Bags
          </h2>
          <p className="text-white opacity-70 leading-relaxed">
            Your destination for luxury handbags and accessories.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex-1 min-w-[200px]">
          <h2 className="font-['Playfair_Display',serif] text-[#d4af37] text-xl mb-5">
            Quick Links
          </h2>
          <Link
            to="/"
            className="block text-white opacity-80 hover:opacity-100 hover:text-[#d4af37] no-underline mb-2.5 transition-opacity duration-300"
          >
            Home
          </Link>
          <Link
            to="/shop"
            className="block text-white opacity-80 hover:opacity-100 hover:text-[#d4af37] no-underline mb-2.5 transition-opacity duration-300"
          >
            Shop
          </Link>
          <Link
            to="/contact"
            className="block text-white opacity-80 hover:opacity-100 hover:text-[#d4af37] no-underline mb-2.5 transition-opacity duration-300"
          >
            Contact Us
          </Link>
        </div>

        {/* Support */}
        <div className="flex-1 min-w-[200px]">
          <h2 className="font-['Playfair_Display',serif] text-[#d4af37] text-xl mb-5">
            Support
          </h2>
          <a
            href="#"
            className="block text-white opacity-80 hover:opacity-100 hover:text-[#d4af37] no-underline mb-2.5 transition-opacity duration-300"
          >
            FAQ
          </a>
          <a
            href="#"
            className="block text-white opacity-80 hover:opacity-100 hover:text-[#d4af37] no-underline mb-2.5 transition-opacity duration-300"
          >
            Shipping Policy
          </a>
          <a
            href="#"
            className="block text-white opacity-80 hover:opacity-100 hover:text-[#d4af37] no-underline mb-2.5 transition-opacity duration-300"
          >
            Returns
          </a>
        </div>
        {/* Social Links */}
        <div className="flex-1 min-w-[200px]">
          <h2 className="font-['Playfair_Display',serif] text-[#d4af37] text-xl mb-5">
            Follow Us
          </h2>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#d4af37] transition-colors duration-300"
              aria-label="Facebook"
            >
              F
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#d4af37] transition-colors duration-300"
              aria-label="Instagram"
            >
              I
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#d4af37] transition-colors duration-300"
              aria-label="Twitter"
            >
              T
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="text-center pt-5 border-t border-white/10">
        <p className="text-white opacity-70 text-sm">
          &copy; 2026 Aura Bags. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
