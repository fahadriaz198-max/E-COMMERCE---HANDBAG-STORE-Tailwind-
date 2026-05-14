import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
import Navbar from "./components/Navbar/page";
import Footer from "./components/Footer/page";
import Login from "./pages/Login/page";
import Signup from "./pages/Signup/page";
import Shop from "./pages/Shop/page";
import Cart from "./pages/Cart/page";
import Dashboard from "./pages/Dashboard/page";
import Contact from "./pages/Contact/page";
import About from "./pages/About/page";
import Register from "./pages/Register/page";
import Reviews from "./pages/Reviews/page";
import Profile from "./pages/Profile/page";
import './index.css';

function Home() {
  return (
    <div className="flex flex-col min-h-screen font-[Outfit,sans-serif] bg-white dark:bg-gray-900 text-[#222] dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="flex-1 px-[5%] py-10">
        {/* Hero Section */}
        <section className="flex flex-col md:flex-row items-center justify-between bg-[#f9f9f9] dark:bg-[#1a1a1a] rounded-lg p-10 mb-10 gap-8 transition-colors duration-300 border border-transparent dark:border-[#333]">
          <div className="flex-1 md:pr-10">
            <h1 className="font-['Playfair_Display',serif] text-4xl md:text-5xl font-semibold text-[#2c2c2c] dark:text-white mb-5 leading-tight">
              Elegance in Every Stitch
            </h1>
            <p className="text-[#555] dark:text-gray-300 leading-relaxed mb-8 text-lg">
              Discover our exclusive collection of luxury handbags crafted for
              the modern, sophisticated individual. Find your perfect aura.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center bg-[#d4af37] hover:bg-[#c79624] text-white font-semibold px-6 py-3 rounded transition-colors duration-300 no-underline"
            >
              Shop Collection
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="/images/hero.png"
              alt="Luxury Handbag Hero"
              className="max-w-full rounded-lg shadow-md"
            />
          </div>
        </section>

        {/* Featured Products */}
        <h2 className="font-['Playfair_Display',serif] text-3xl text-[#2c2c2c] dark:text-white mb-6">
          Featured Pieces
        </h2>
        <section className="flex flex-wrap justify-center gap-8 my-9">
          {[
            { img: "/images/product1.png", name: "Midnight Noir", price: "$250", alt: "Black Leather Handbag" },
            { img: "/images/product2.png", name: "Desert Sand Tote", price: "$180", alt: "Beige Tote Bag" },
            { img: "/images/product3.png", name: "Crimson Crossbody", price: "$140", alt: "Red Crossbody Bag" },
          ].map((product) => (
            <div
              key={product.name}
              className="flex flex-col bg-[#f9f9f9] dark:bg-[#1a1a1a] rounded-lg p-5 w-72 border border-[#f0f0f0] dark:border-[#333] items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={product.img}
                alt={product.alt}
                className="w-full h-60 object-cover rounded mb-4"
              />
              <h3 className="font-['Playfair_Display',serif] text-lg text-[#2c2c2c] dark:text-white my-2">
                {product.name}
              </h3>
              <p className="text-[#d4af37] font-semibold text-lg mb-4">{product.price}</p>
              <button className="bg-[#2c2c2c] hover:bg-[#d4af37] dark:bg-[#d4af37] dark:hover:bg-[#c79624] text-white font-semibold px-5 py-2 rounded transition-colors duration-300 cursor-pointer flex items-center justify-center w-full">
                Add to Cart
              </button>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
