import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

function About() {
  function showInfo() {
    alert("Welcome to Aura Bags! We provide the best handbags for you.");
  }

  return (
    <div className="flex flex-col min-h-screen font-[Outfit,sans-serif] bg-white dark:bg-gray-900 text-[#222] dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="flex-1 px-[5%] py-10">
        <h1 className="font-['Playfair_Display',serif] text-4xl text-[#2c2c2c] dark:text-white mb-5">
          About Aura Bags
        </h1>

        <p className="text-[#555] dark:text-gray-300 leading-relaxed mb-6">
          Aura Bags is a modern online handbag store created for people who love fashion and elegance.
          We provide stylish, high-quality handbags that match your personality and lifestyle.
        </p>

        <h2 className="font-['Playfair_Display',serif] text-2xl text-[#2c2c2c] dark:text-white mb-3 mt-8 border-t border-gray-200 dark:border-gray-700 pt-8">
          Our Journey
        </h2>
        <p className="text-[#555] dark:text-gray-300 leading-relaxed mb-6">
          Founded in 2020, Aura Bags started with a simple idea: to create a space where luxury meets everyday practicality. Over the past few years, we have grown from a small passionate team into a well-known name in the fashion accessory world, shipping our products globally and continuously pushing the boundaries of modern handbag design.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10">
          <img
            src="/images/product1.png"
            alt="Aura Bags Collection"
            className="w-full h-80 object-cover rounded-xl shadow-lg border border-[#f0f0f0] dark:border-[#333]"
          />
          <div className="flex flex-col justify-center">
            <h2 className="font-['Playfair_Display',serif] text-2xl text-[#2c2c2c] dark:text-white mb-3">
              Our Mission
            </h2>
            <p className="text-[#555] dark:text-gray-300 leading-relaxed mb-6">
              Our mission is to provide premium handbags at affordable prices while maintaining quality and customer satisfaction. We believe that a handbag is more than just an accessory—it's an extension of your persona.
            </p>
          </div>
        </div>

        <div className="bg-[#f9f9f9] dark:bg-[#1a1a1a] p-8 rounded-xl border border-[#f0f0f0] dark:border-[#333] shadow-sm mb-12">
          <h2 className="font-['Playfair_Display',serif] text-2xl text-[#2c2c2c] dark:text-white mb-4 text-center">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-4">
              <div className="text-[#d4af37] text-4xl mb-3">✦</div>
              <h4 className="font-semibold text-lg mb-2 text-[#2c2c2c] dark:text-white">Premium Quality</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Crafted from the finest materials for durability.</p>
            </div>
            <div className="p-4">
              <div className="text-[#d4af37] text-4xl mb-3">✧</div>
              <h4 className="font-semibold text-lg mb-2 text-[#2c2c2c] dark:text-white">Affordable Pricing</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Luxury does not have to break the bank.</p>
            </div>
            <div className="p-4">
              <div className="text-[#d4af37] text-4xl mb-3">✦</div>
              <h4 className="font-semibold text-lg mb-2 text-[#2c2c2c] dark:text-white">Modern Designs</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Staying ahead of the latest fashion trends.</p>
            </div>
            <div className="p-4">
              <div className="text-[#d4af37] text-4xl mb-3">✧</div>
              <h4 className="font-semibold text-lg mb-2 text-[#2c2c2c] dark:text-white">Customer First</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Your satisfaction is our primary goal.</p>
            </div>
          </div>
        </div>

        <h2 className="font-['Playfair_Display',serif] text-2xl text-[#2c2c2c] dark:text-white mb-3">
          Our Vision
        </h2>
        <p className="text-[#555] dark:text-gray-300 leading-relaxed mb-8">
          We aim to become a trusted fashion brand and deliver the best shopping experience to our
          customers.
        </p>

        <h2 className="font-['Playfair_Display',serif] text-3xl text-center text-[#2c2c2c] dark:text-white mb-8 mt-12 border-t border-gray-200 dark:border-gray-700 pt-8">
          Meet Our Team
        </h2>
        <div className="flex flex-wrap justify-center gap-8 mb-10">
          {[
            { img: "https://i.pravatar.cc/300?img=1", name: "Sarah Jenkins", role: "Founder & CEO" },
            { img: "https://i.pravatar.cc/300?img=2", name: "Michael Lee", role: "Head Designer" },
            { img: "https://i.pravatar.cc/300?img=3", name: "Elena Gomez", role: "Marketing Director" },
          ].map((member) => (
            <div
              key={member.name}
              className="bg-[#f9f9f9] dark:bg-[#1a1a1a] rounded-lg p-6 w-64 border border-[#f0f0f0] dark:border-[#333] text-center transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-32 h-32 rounded-full mx-auto object-cover mb-4 border-2 border-[#d4af37]"
              />
              <h3 className="font-semibold text-lg text-[#2c2c2c] dark:text-white">{member.name}</h3>
              <p className="text-[#d4af37] text-sm mt-1">{member.role}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <button
            onClick={showInfo}
            className="bg-[#2c2c2c] hover:bg-[#d4af37] dark:bg-[#d4af37] dark:hover:bg-[#c79624] text-white font-semibold px-8 py-4 rounded text-lg transition-colors duration-300 cursor-pointer flex items-center justify-center"
          >
            Learn More
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default About;
