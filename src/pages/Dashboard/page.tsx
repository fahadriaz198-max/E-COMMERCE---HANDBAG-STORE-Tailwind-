import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [activeNav, setActiveNav] = useState("Dashboard");

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 300);
    return () => {
      clearTimeout(timer);
    };
  }, []);

  const bars = [
    { height: "40%", val: "$2K" },
    { height: "65%", val: "$4.5K" },
    { height: "50%", val: "$3.2K" },
    { height: "80%", val: "$6K" },
    { height: "45%", val: "$2.8K" },
    { height: "90%", val: "$7.5K" },
    { height: "100%", val: "$8.2K" },
  ];

  const navItems = [
    {
      label: "Dashboard",
      icon: <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />,
    },
    {
      label: "Products",
      icon: <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" />,
    },
    {
      label: "Orders",
      icon: <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />,
    },
    {
      label: "Customers",
      icon: <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />,
    },
    {
      label: "Settings",
      icon: <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.06-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.73,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.06,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.43-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.49-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z" />,
    },
  ];

  // Glass panel reusable style
  const glass = "bg-[rgba(36,36,36,0.6)] backdrop-blur-xl border border-[rgba(212,175,55,0.15)] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)]";

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#121212] text-[#f5f5f5] font-[Outfit,sans-serif] overflow-x-hidden">

      {/* ── Sidebar ── */}
      <aside className="w-full md:w-[280px] md:fixed md:left-0 md:top-0 md:h-screen bg-gradient-to-b from-[#1a1a1a] to-[#0d0d0d] border-b md:border-b-0 md:border-r border-[#333] flex flex-col px-5 py-8 box-border z-10">
        {/* Brand */}
        <div
          className="font-['Playfair_Display',serif] text-4xl text-center mb-10 tracking-widest"
          style={{
            background: "linear-gradient(135deg, #d4af37 0%, #f3e5ab 50%, #d4af37 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          AURA
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-4 flex-1">
          {navItems.map(({ label, icon }) => (
            <a
              key={label}
              href="#"
              onClick={(e) => { e.preventDefault(); setActiveNav(label); }}
              className={`flex items-center gap-4 px-5 py-3 rounded-lg text-lg no-underline transition-all duration-300 ${
                activeNav === label
                  ? "bg-[rgba(212,175,55,0.1)] text-[#d4af37] translate-x-1"
                  : "text-[#ccc] hover:bg-[rgba(212,175,55,0.1)] hover:text-[#d4af37] hover:translate-x-1"
              }`}
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">{icon}</svg>
              {label}
            </a>
          ))}

          {/* Cart Link */}
          <Link
            to="/cart"
            onClick={() => setActiveNav("Cart")}
            className={`flex items-center gap-4 px-5 py-3 rounded-lg text-lg no-underline transition-all duration-300 ${
              activeNav === "Cart"
                ? "bg-[rgba(212,175,55,0.1)] text-[#d4af37] translate-x-1"
                : "text-[#ccc] hover:bg-[rgba(212,175,55,0.1)] hover:text-[#d4af37] hover:translate-x-1"
            }`}
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
            Cart
          </Link>
        </nav>

        {/* Storefront Link */}
        <div className="mt-auto pt-5 border-t border-[#333]">
          <Link
            to="/"
            className="text-[#aaa] no-underline flex items-center gap-2.5 hover:text-[#d4af37] transition-colors duration-300"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" />
            </svg>
            View Storefront
          </Link>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="flex-1 md:ml-[280px] p-10 flex flex-col gap-8 box-border w-full md:max-w-[calc(100vw-280px)]">

        {/* Welcome Header */}
        <header className={`${glass} flex flex-col md:flex-row justify-between items-start md:items-center p-8 gap-4`}>
          <div>
            <h1
              className="m-0 text-4xl font-['Playfair_Display',serif]"
              style={{
                background: "linear-gradient(135deg, #d4af37 0%, #f3e5ab 50%, #d4af37 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Welcome back, Admin
            </h1>
            <p className="mt-1.5 text-[#aaa] text-lg">
              Here's what's happening with Aura Bags today.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="bg-gradient-to-br from-[#d4af37] to-[#c79624] text-[#121212] px-6 py-3 border-none rounded-lg font-semibold text-base cursor-pointer transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.3)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(212,175,55,0.4)] font-[Outfit,sans-serif]">
              + New Product
            </button>
            <button className="bg-transparent border border-[#d4af37] text-[#d4af37] px-6 py-3 rounded-lg font-semibold text-base cursor-pointer transition-all duration-300 hover:-translate-y-0.5 font-[Outfit,sans-serif]">
              Download Report
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />,
              value: "$42,500",
              label: "Total Revenue (This Month)",
            },
            {
              icon: <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />,
              value: "128",
              label: "New Orders",
            },
            {
              icon: <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />,
              value: "3,420",
              label: "Website Visitors",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`${glass} p-6 flex items-center gap-5 transition-transform duration-300 hover:-translate-y-1`}
            >
              <div className="w-16 h-16 bg-[rgba(212,175,55,0.1)] rounded-full flex items-center justify-center text-[#d4af37] shrink-0">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">{stat.icon}</svg>
              </div>
              <div>
                <h3 className="m-0 text-3xl text-white font-[Outfit,sans-serif]">{stat.value}</h3>
                <p className="mt-1.5 text-[#aaa] text-sm">{stat.label}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Inventory Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z" />,
              title: "Insert New Stock",
              desc: "Add latest collections",
            },
            {
              icon: <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />,
              title: "View All Stock",
              desc: "Manage existing items",
            },
            {
              icon: <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />,
              title: "Update Stock",
              desc: "Modify pricing & qty",
            },
            {
              icon: <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />,
              title: "Delete Stock",
              desc: "Remove discontinued items",
            },
          ].map((card) => (
            <div
              key={card.title}
              className={`${glass} p-8 text-center flex flex-col items-center gap-4 cursor-pointer relative overflow-hidden transition-all duration-300 hover:border-[#d4af37] group`}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
              <svg className="w-10 h-10 fill-[#d4af37]" viewBox="0 0 24 24">{card.icon}</svg>
              <h4 className="m-0 text-lg text-white">{card.title}</h4>
              <p className="m-0 text-sm text-[#aaa]">{card.desc}</p>
            </div>
          ))}
        </section>

        {/* Charts + Activity */}
        <section className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
          {/* Bar Chart */}
          <div className={`${glass} p-8`}>
            <h3 className="mt-0 text-white mb-5">Revenue Overview (Last 7 Days)</h3>
            <div className="flex items-end gap-4 h-48 mt-5 border-b border-[#444] pb-2.5">
              {bars.map((bar, index) => (
                <div
                  key={index}
                  className="flex-1 bg-gradient-to-t from-[#8b7324] to-[#d4af37] rounded-t min-w-[30px] relative group transition-all duration-1000"
                  style={{ height: mounted ? bar.height : "0" }}
                  data-val={bar.val}
                >
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                    {bar.val}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Timeline */}
          <div className={`${glass} p-8`}>
            <h3 className="mt-0 text-white mb-5">Recent Activity</h3>
            <ul className="list-none p-0 m-0">
              {[
                {
                  icon: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />,
                  title: "Stock updated",
                  desc: "Midnight Noir qty increased to 15.",
                },
                {
                  icon: <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />,
                  title: "New Order #402",
                  desc: "Desert Sand Tote sold to Anna M.",
                },
                {
                  icon: <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />,
                  title: "Product Added",
                  desc: "Ivory Clutch is now live.",
                },
              ].map((item, i, arr) => (
                <li key={item.title} className="flex gap-4 mb-5 relative">
                  {i < arr.length - 1 && (
                    <div className="absolute left-[19px] top-[30px] bottom-[-20px] w-0.5 bg-[#333]" />
                  )}
                  <div className="w-10 h-10 bg-[#222] border-2 border-[#d4af37] rounded-full flex items-center justify-center z-10 shrink-0">
                    <svg className="w-5 h-5 fill-[#d4af37]" viewBox="0 0 24 24">{item.icon}</svg>
                  </div>
                  <div>
                    <h5 className="m-0 mb-1 text-base text-white">{item.title}</h5>
                    <p className="m-0 text-sm text-[#888]">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Inventory Table */}
        <section className={`${glass} p-8`}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-5 gap-4">
            <h3 className="m-0 text-white">Inventory Management</h3>
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Search by name, category..."
                className="bg-black/50 border border-[#444] text-white px-5 py-2.5 rounded-full w-full md:w-64 font-[Outfit,sans-serif] focus:outline-none focus:border-[#d4af37] transition-colors duration-300"
              />
              <select
                className="bg-black/50 border border-[#444] text-white px-5 py-2.5 rounded-full w-36 font-[Outfit,sans-serif] cursor-pointer focus:outline-none focus:border-[#d4af37] transition-colors duration-300"
              >
                <option value="">All Categories</option>
                <option value="tote">Tote Bags</option>
                <option value="crossbody">Crossbody</option>
                <option value="clutch">Clutches</option>
              </select>
              <button className="bg-gradient-to-br from-[#d4af37] to-[#c79624] text-[#121212] px-4 py-2.5 border-none rounded-lg font-semibold cursor-pointer transition-all duration-300 hover:-translate-y-0.5 font-[Outfit,sans-serif]">
                Filter
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-y-2.5">
              <thead>
                <tr>
                  {["Product", "Category", "Price", "Quantity", "Status", "Actions"].map((h) => (
                    <th key={h} className="text-left px-5 py-2.5 text-[#aaa] font-normal border-b border-[#333]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { img: "/images/product1.png", name: "Midnight Noir", cat: "Satchel", price: "$250.00", qty: 15, status: "In Stock", statusClass: "bg-[rgba(46,213,115,0.2)] text-[#2ed573]" },
                  { img: "/images/product2.png", name: "Desert Sand Tote", cat: "Tote", price: "$180.00", qty: 3, status: "Low Stock", statusClass: "bg-[rgba(255,165,2,0.2)] text-[#ffa502]" },
                  { img: "/images/product3.png", name: "Crimson Crossbody", cat: "Crossbody", price: "$140.00", qty: 0, status: "Out of Stock", statusClass: "bg-[rgba(255,71,87,0.2)] text-[#ff4757]" },
                ].map((row) => (
                  <tr key={row.name} className="hover:[&>td]:bg-[rgba(212,175,55,0.05)]">
                    <td className="px-5 py-4 bg-white/[0.02] first:rounded-l-lg">
                      <div className="flex items-center gap-4">
                        <img
                          src={row.img}
                          alt={row.name}
                          className="w-12 h-12 rounded-lg object-cover border border-[#333]"
                        />
                        <strong>{row.name}</strong>
                      </div>
                    </td>
                    <td className="px-5 py-4 bg-white/[0.02]">{row.cat}</td>
                    <td className="px-5 py-4 bg-white/[0.02]">{row.price}</td>
                    <td className="px-5 py-4 bg-white/[0.02]">{row.qty}</td>
                    <td className="px-5 py-4 bg-white/[0.02]">
                      <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${row.statusClass}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 bg-white/[0.02] last:rounded-r-lg">
                      <button className="bg-transparent border-none text-[#d4af37] cursor-pointer mr-2.5 font-[Outfit,sans-serif] hover:underline">
                        Edit
                      </button>
                      <button className="bg-transparent border-none text-[#ff4757] cursor-pointer font-[Outfit,sans-serif] hover:underline">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Admin Footer */}
        <footer className="border-t border-[#333] mt-8 pt-5 pb-5 text-center text-[#888] text-sm">
          &copy; 2026 Aura Bags Admin System. All rights reserved. Version 2.4.1 Premium
        </footer>
      </main>
    </div>
  );
}
