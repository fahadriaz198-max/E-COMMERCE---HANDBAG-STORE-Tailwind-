import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "Sophia L.",
      rating: 5,
      comment: "Absolutely love my new handbag! The quality is outstanding and it looks even better in person.",
      date: "October 12, 2026",
    },
    {
      id: 2,
      name: "Emma W.",
      rating: 4,
      comment: "Great customer service and fast shipping. The bag is beautiful, just slightly smaller than expected.",
      date: "September 28, 2026",
    },
    {
      id: 3,
      name: "Olivia R.",
      rating: 5,
      comment: "This is my third purchase from Aura Bags. They never disappoint! Elegant designs and durable materials.",
      date: "September 15, 2026",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 text-[#222] dark:text-white font-[Outfit,sans-serif] transition-colors duration-300">
      <Navbar />
      <main className="flex-1 px-[5%] py-10">
        <h1 className="font-['Playfair_Display',serif] text-4xl text-center text-[#2c2c2c] dark:text-white mb-2">
          Customer Reviews
        </h1>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
          See what our community has to say about their Aura Bags experience.
        </p>

        {/* Overall Rating Summary */}
        <div className="bg-[#f9f9f9] dark:bg-[#1a1a1a] p-8 rounded-xl border border-[#f0f0f0] dark:border-[#333] shadow-sm flex flex-col md:flex-row items-center justify-between mb-12 max-w-4xl mx-auto transition-colors duration-300">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h2 className="text-3xl font-bold text-[#2c2c2c] dark:text-white mb-2">4.8 / 5.0</h2>
            <div className="text-[#d4af37] text-2xl mb-2">★★★★★</div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Based on 128 verified reviews</p>
          </div>
          
          <div className="flex-1 w-full max-w-sm px-0 md:px-8">
            {[
              { stars: 5, pct: "85%" },
              { stars: 4, pct: "10%" },
              { stars: 3, pct: "5%" },
              { stars: 2, pct: "0%" },
              { stars: 1, pct: "0%" },
            ].map((row) => (
              <div key={row.stars} className="flex items-center gap-3 mb-1 text-sm">
                <span className="w-12 text-right text-gray-600 dark:text-gray-300">{row.stars} Stars</span>
                <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-[#d4af37]" style={{ width: row.pct }}></div>
                </div>
                <span className="w-10 text-gray-500">{row.pct}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 md:mt-0 text-center">
            <button className="bg-[#2c2c2c] hover:bg-[#d4af37] dark:bg-[#d4af37] dark:hover:bg-[#c79624] text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 shadow-md w-full md:w-auto">
              Write a Review
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-[#f9f9f9] dark:bg-[#1a1a1a] p-6 rounded-lg border border-[#f0f0f0] dark:border-[#333] shadow-sm transition-colors duration-300"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">{review.name}</h3>
                <span className="text-sm text-gray-500 dark:text-gray-400">{review.date}</span>
              </div>
              <div className="mb-4">
                <span className="text-[#d4af37] text-xl">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </span>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed italic">
                "{review.comment}"
              </p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Reviews;
