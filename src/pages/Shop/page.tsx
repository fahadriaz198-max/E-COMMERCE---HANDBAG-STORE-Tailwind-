import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

const products = [
  { img: "/images/product1.png", name: "Midnight Noir", price: "$250", alt: "Black Leather Handbag" },
  { img: "/images/product2.png", name: "Desert Sand Tote", price: "$180", alt: "Beige Tote Bag" },
  { img: "/images/product3.png", name: "Crimson Crossbody", price: "$140", alt: "Red Crossbody Bag" },
  { img: "/images/product1.png", name: "Obsidian Clutch", price: "$120", alt: "Obsidian Clutch" },
  { img: "/images/product2.png", name: "Ivory Satchel", price: "$210", alt: "Ivory Satchel" },
  { img: "/images/product3.png", name: "Ruby Weekend Bag", price: "$350", alt: "Ruby Weekend Bag" },
];

function Shop() {
  return (
    <div className="flex flex-col min-h-screen font-[Outfit,sans-serif] bg-white dark:bg-gray-900 text-[#222] dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="flex-1 px-[5%] py-10">
        <h1 className="font-['Playfair_Display',serif] text-4xl text-[#2c2c2c] dark:text-white mb-3">
          Our Collection
        </h1>
        <p className="text-[#555] dark:text-gray-300 leading-relaxed mb-8">
          Explore our wide range of elegant handbags perfect for any occasion.
        </p>

        <section className="flex flex-wrap justify-center gap-8 my-9">
          {products.map((product) => (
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

export default Shop;
