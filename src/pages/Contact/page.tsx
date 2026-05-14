import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

function Contact() {
  return (
    <div className="flex flex-col min-h-screen font-[Outfit,sans-serif] bg-white dark:bg-gray-900 text-[#222] dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="flex-1 px-[5%] py-10">
        <div className="max-w-[500px] mx-auto bg-[#f9f9f9] dark:bg-[#1a1a1a] p-10 rounded-lg border border-[#f0f0f0] dark:border-[#333] transition-colors duration-300">
          <h2 className="font-['Playfair_Display',serif] text-3xl text-[#2c2c2c] dark:text-white text-center mt-0 mb-4">
            Get In Touch
          </h2>
          <p className="text-[#555] dark:text-gray-300 text-center mb-8 leading-relaxed">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>

          <form action="#" method="POST">
            <div className="mb-5 flex flex-col">
              <label htmlFor="name" className="mb-2 font-semibold text-[#222]">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Jane Doe"
                className="w-full px-3 py-3 border border-[#e0e0e0] dark:border-gray-700 rounded bg-white dark:bg-gray-800 text-[#222] dark:text-white font-[Outfit,sans-serif] box-border focus:outline-none focus:border-[#d4af37] transition-colors duration-300"
              />
            </div>
            <div className="mb-5 flex flex-col">
              <label htmlFor="email" className="mb-2 font-semibold text-[#222]">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="you@example.com"
                className="w-full px-3 py-3 border border-[#e0e0e0] dark:border-gray-700 rounded bg-white dark:bg-gray-800 text-[#222] dark:text-white font-[Outfit,sans-serif] box-border focus:outline-none focus:border-[#d4af37] transition-colors duration-300"
              />
            </div>
            <div className="mb-5 flex flex-col">
              <label htmlFor="subject" className="mb-2 font-semibold text-[#222]">
                Subject
              </label>
              <select
                id="subject"
                name="subject"
                className="w-full px-3 py-3 border border-[#e0e0e0] dark:border-gray-700 rounded bg-white dark:bg-gray-800 text-[#222] dark:text-white font-[Outfit,sans-serif] hover:border-[#ccc] focus:outline-none focus:border-[#d4af37] transition-colors duration-300"
              >
                <option value="general">General Inquiry</option>
                <option value="support">Customer Support</option>
                <option value="returns">Returns &amp; Exchanges</option>
                <option value="wholesale">Wholesale</option>
              </select>
            </div>
            <div className="mb-5 flex flex-col">
              <label htmlFor="message" className="mb-2 font-semibold text-[#222]">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="How can we help you?"
                className="w-full px-3 py-3 border border-[#e0e0e0] dark:border-gray-700 rounded bg-white dark:bg-gray-800 text-[#222] dark:text-white font-[Outfit,sans-serif] box-border focus:outline-none focus:border-[#d4af37] transition-colors duration-300 resize-y"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#2c2c2c] hover:bg-[#d4af37] text-white font-semibold px-8 py-4 rounded text-lg transition-colors duration-300 cursor-pointer flex items-center justify-center mt-2"
            >
              Send Message
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Contact;
