import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

function About() {
  function showInfo() {
    alert("Welcome to Aura Bags! We provide the best handbags for you.");
  }

  return (
    <div className="flex flex-col min-h-screen font-[Outfit,sans-serif] bg-white text-[#222]">
      <Navbar />
      <main className="flex-1 px-[5%] py-10">
        <h1 className="font-['Playfair_Display',serif] text-4xl text-[#2c2c2c] mb-5">
          About Aura Bags
        </h1>

        <p className="text-[#555] leading-relaxed mb-6">
          Aura Bags is a modern online handbag store created for people who love fashion and elegance.
          We provide stylish, high-quality handbags that match your personality and lifestyle.
        </p>

        <div className="text-center my-5">
          <img
            src="/images/product1.png"
            alt="Aura Bags"
            className="w-64 rounded-lg shadow-md inline-block"
          />
        </div>

        <h2 className="font-['Playfair_Display',serif] text-2xl text-[#2c2c2c] mb-3 mt-8">
          Our Mission
        </h2>
        <p className="text-[#555] leading-relaxed mb-6">
          Our mission is to provide premium handbags at affordable prices while maintaining quality
          and customer satisfaction.
        </p>

        <h2 className="font-['Playfair_Display',serif] text-2xl text-[#2c2c2c] mb-3">
          Why Choose Us?
        </h2>
        <ul className="list-disc list-inside text-[#555] leading-relaxed mb-6 space-y-1">
          <li>Premium quality products</li>
          <li>Affordable pricing</li>
          <li>Modern designs</li>
          <li>Customer satisfaction first</li>
        </ul>

        <h2 className="font-['Playfair_Display',serif] text-2xl text-[#2c2c2c] mb-3">
          Our Vision
        </h2>
        <p className="text-[#555] leading-relaxed mb-8">
          We aim to become a trusted fashion brand and deliver the best shopping experience to our
          customers.
        </p>

        <button
          onClick={showInfo}
          className="bg-[#2c2c2c] hover:bg-[#d4af37] text-white font-semibold px-8 py-4 rounded text-lg transition-colors duration-300 cursor-pointer flex items-center justify-center"
        >
          Learn More
        </button>
      </main>
      <Footer />
    </div>
  );
}

export default About;
