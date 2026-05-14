import { useState } from "react";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";
import { Link } from "react-router-dom";

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Midnight Noir",
      desc: "Color: Black / Size: Medium",
      price: 250.0,
      qty: 1,
      img: "/images/product1.png",
    },
    {
      id: 2,
      name: "Desert Sand Tote",
      desc: "Color: Beige / Size: Large",
      price: 180.0,
      qty: 2,
      img: "/images/product2.png",
    },
  ]);

  const [removingIds, setRemovingIds] = useState<number[]>([]);

  const handleQtyChange = (id: number, delta: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const handleRemove = (id: number) => {
    setRemovingIds((prev) => [...prev, id]);
    setTimeout(() => {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      setRemovingIds((prev) => prev.filter((rId) => rId !== id));
    }, 400);
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingEstimate = 15.0;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingEstimate + tax;

  return (
    <div className="flex flex-col min-h-screen font-[Outfit,sans-serif] bg-[#fdfbf7] dark:bg-gray-900 text-[#2c2c2c] dark:text-white transition-colors duration-300">
      <Navbar />

      {/* Cart Hero */}
      <section className="py-16 px-[5%] text-center bg-gradient-to-br from-[rgba(212,175,55,0.1)] to-transparent border-b border-[rgba(212,175,55,0.2)] mb-10">
        <h1 className="font-['Playfair_Display',serif] text-5xl text-[#2c2c2c] dark:text-white m-0">
          Your Shopping Bag
        </h1>
        <p className="text-[#777] text-lg mt-2.5">
          Review your selected luxury pieces before checkout.
        </p>
      </section>

      <main className="flex flex-col lg:flex-row gap-10 px-[5%] max-w-[1400px] mx-auto mb-16 w-full box-border items-start">
        {cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="w-full text-center py-20 px-5 bg-white/70 dark:bg-[#1a1a1a]/70 backdrop-blur-xl border border-[rgba(212,175,55,0.2)] rounded-2xl shadow-lg transition-colors duration-300">
            <svg className="w-24 h-24 fill-[#ddd] mx-auto mb-5" viewBox="0 0 24 24">
              <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
            <h2 className="font-['Playfair_Display',serif] text-3xl mb-4">Your bag is empty</h2>
            <p className="text-[#777] mb-8">
              Explore our exclusive collections and find your perfect accessory.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center bg-[#d4af37] hover:bg-[#c79624] text-white font-semibold px-6 py-3 rounded transition-colors duration-300 no-underline"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <section className="flex-[2] w-full bg-white/70 dark:bg-[#1a1a1a]/70 backdrop-blur-xl border border-[rgba(212,175,55,0.2)] rounded-2xl shadow-lg overflow-hidden transition-colors duration-300">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left px-5 py-4 font-semibold text-[#555] border-b-2 border-[#eaeaea] uppercase text-sm tracking-widest">
                      Product Details
                    </th>
                    <th className="text-left px-5 py-4 font-semibold text-[#555] border-b-2 border-[#eaeaea] uppercase text-sm tracking-widest">
                      Price
                    </th>
                    <th className="text-left px-5 py-4 font-semibold text-[#555] border-b-2 border-[#eaeaea] uppercase text-sm tracking-widest">
                      Quantity
                    </th>
                    <th className="text-left px-5 py-4 font-semibold text-[#555] border-b-2 border-[#eaeaea] uppercase text-sm tracking-widest">
                      Total
                    </th>
                    <th className="px-5 py-4 border-b-2 border-[#eaeaea]"></th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr
                      key={item.id}
                      style={
                        removingIds.includes(item.id)
                          ? { transition: "all 0.4s ease", opacity: 0, transform: "translateX(20px)" }
                          : {}
                      }
                    >
                      <td className="px-5 py-5 border-b border-[#eaeaea] align-middle">
                        <div className="flex items-center gap-5">
                          <img
                            src={item.img}
                            alt={item.name}
                            className="w-20 h-20 object-cover rounded-lg shadow-md"
                          />
                          <div>
                            <h4 className="m-0 mb-1 text-xl font-['Playfair_Display',serif]">
                              {item.name}
                            </h4>
                            <p className="m-0 text-sm text-[#888]">{item.desc}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-5 border-b border-[#eaeaea] align-middle">
                        <strong>${item.price.toFixed(2)}</strong>
                      </td>
                      <td className="px-5 py-5 border-b border-[#eaeaea] align-middle">
                        <div className="flex items-center bg-white dark:bg-gray-800 border border-[#ddd] dark:border-gray-700 rounded-full w-max overflow-hidden transition-colors duration-300">
                          <button
                            className="bg-transparent border-none px-4 py-2 text-xl cursor-pointer text-[#2c2c2c] dark:text-white hover:bg-[rgba(212,175,55,0.1)] hover:text-[#d4af37] transition-colors duration-300"
                            onClick={() => handleQtyChange(item.id, -1)}
                          >
                            -
                          </button>
                          <input
                            type="number"
                            className="w-10 text-center border-none text-base font-semibold bg-transparent text-[#2c2c2c] dark:text-white focus:outline-none"
                            value={item.qty}
                            readOnly
                          />
                          <button
                            className="bg-transparent border-none px-4 py-2 text-xl cursor-pointer text-[#2c2c2c] dark:text-white hover:bg-[rgba(212,175,55,0.1)] hover:text-[#d4af37] transition-colors duration-300"
                            onClick={() => handleQtyChange(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="px-5 py-5 border-b border-[#eaeaea] align-middle">
                        <strong>${(item.price * item.qty).toFixed(2)}</strong>
                      </td>
                      <td className="px-5 py-5 border-b border-[#eaeaea] align-middle">
                        <button
                          title="Remove item"
                          onClick={() => handleRemove(item.id)}
                          className="bg-transparent border-none text-[#ff4757] cursor-pointer flex items-center gap-1 text-sm px-3 py-2 rounded-md hover:bg-[rgba(255,71,87,0.1)] transition-colors duration-300"
                        >
                          <svg style={{ width: "16px", height: "16px", fill: "currentColor" }} viewBox="0 0 24 24">
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            {/* Order Summary */}
            <aside className="flex-1 p-8 sticky top-24 w-full box-border bg-white/70 dark:bg-[#1a1a1a]/70 backdrop-blur-xl border border-[rgba(212,175,55,0.2)] rounded-2xl shadow-lg transition-colors duration-300">
              <h3 className="mt-0 text-2xl font-['Playfair_Display',serif] border-b border-[#eaeaea] pb-4 mb-5">
                Order Summary
              </h3>

              <div className="flex justify-between mb-4 text-lg">
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
              <div className="flex justify-between mb-4 text-lg">
                <span>Shipping Estimate</span>
                <strong>${shippingEstimate.toFixed(2)}</strong>
              </div>
              <div className="flex justify-between mb-4 text-lg">
                <span>Tax</span>
                <strong>${tax.toFixed(2)}</strong>
              </div>

              {/* Promo Code */}
              <div className="mb-6">
                <label className="text-sm text-[#777]">Gift Card or Promo Code</label>
                <div className="flex gap-2.5 mt-2.5">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="flex-1 px-4 py-3 border border-[#ddd] dark:border-[#555] rounded-lg bg-transparent text-[#2c2c2c] dark:text-white font-[Outfit,sans-serif] focus:outline-none focus:border-[#d4af37] transition-colors duration-300"
                  />
                  <button className="bg-[#2c2c2c] hover:bg-[#d4af37] text-white border-none rounded-lg px-5 font-semibold cursor-pointer transition-colors duration-300">
                    Apply
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between text-2xl font-semibold border-t-2 border-[#eaeaea] pt-4 mt-4 text-[#d4af37]">
                <span>Estimated Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              {/* Checkout Button */}
              <button className="w-full mt-5 bg-gradient-to-br from-[#d4af37] to-[#c79624] text-[#121212] py-4 border-none rounded-lg text-xl font-semibold cursor-pointer transition-all duration-300 flex justify-center items-center gap-2.5 shadow-[0_4px_15px_rgba(212,175,55,0.4)] hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(212,175,55,0.5)]">
                <svg style={{ width: "20px", height: "20px", fill: "currentColor" }} viewBox="0 0 24 24">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                </svg>
                Secure Checkout
              </button>

              {/* Shipping Info */}
              <div className="mt-5 text-center text-sm text-[#777] flex justify-center items-center gap-2">
                <svg style={{ width: "16px", height: "16px", fill: "#d4af37" }} viewBox="0 0 24 24">
                  <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                </svg>
                Complimentary shipping on orders over $500
              </div>
            </aside>
          </>
        )}
      </main>

      {/* Recommended Section */}
      <section className="px-[5%] mb-16">
        <h2 className="font-['Playfair_Display',serif] text-3xl text-[#2c2c2c] dark:text-white text-center mb-10">
          You May Also Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { img: "/images/product3.png", name: "Crimson Crossbody", price: "$140.00" },
            { img: "/images/hero.png", name: "Ivory Evening Clutch", price: "$195.00" },
            { img: "/images/product1.png", name: "Sapphire Satchel", price: "$280.00" },
          ].map((rec) => (
            <div
              key={rec.name}
              className="bg-white dark:bg-[#1a1a1a] rounded-xl p-5 text-center border border-[#eaeaea] dark:border-[#333] transition-all duration-300 cursor-pointer hover:-translate-y-1.5 hover:shadow-xl hover:border-[#d4af37] dark:hover:border-[#d4af37]"
            >
              <img
                src={rec.img}
                alt={rec.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="m-0 mb-2.5 text-lg font-['Playfair_Display',serif] text-[#2c2c2c] dark:text-white">{rec.name}</h4>
              <div className="text-[#d4af37] font-semibold text-lg mb-4">{rec.price}</div>
              <button className="bg-transparent border-2 border-[#d4af37] text-[#d4af37] px-5 py-2.5 rounded-full font-semibold cursor-pointer transition-all duration-300 hover:bg-[#d4af37] hover:text-white">
                Add to Bag
              </button>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
