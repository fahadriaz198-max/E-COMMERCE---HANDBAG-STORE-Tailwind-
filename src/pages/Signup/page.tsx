import Navbar from "../../components/Navbar/page";

function Signup() {
  return (
    <div className="flex flex-col min-h-screen font-[Outfit,sans-serif] bg-white dark:bg-gray-900 text-[#222] dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="flex-1 px-[5%] py-10">
        <div className="max-w-[500px] mx-auto bg-[#f9f9f9] dark:bg-[#1a1a1a] p-10 rounded-lg border border-[#f0f0f0] dark:border-[#333] transition-colors duration-300">
          <h2 className="font-['Playfair_Display',serif] text-3xl text-[#2c2c2c] dark:text-white text-center mb-8">
            Create Account
          </h2>
          <form>
            <div className="mb-5 flex flex-col">
              <label className="mb-2 font-semibold text-[#222]">Name</label>
              <input
                type="text"
                required
                className="w-full px-3 py-3 border border-[#e0e0e0] dark:border-gray-700 rounded bg-white dark:bg-gray-800 text-[#222] dark:text-white font-[Outfit,sans-serif] box-border focus:outline-none focus:border-[#d4af37] transition-colors duration-300"
              />
            </div>
            <div className="mb-5 flex flex-col">
              <label className="mb-2 font-semibold text-[#222]">Email</label>
              <input
                type="email"
                required
                className="w-full px-3 py-3 border border-[#e0e0e0] dark:border-gray-700 rounded bg-white dark:bg-gray-800 text-[#222] dark:text-white font-[Outfit,sans-serif] box-border focus:outline-none focus:border-[#d4af37] transition-colors duration-300"
              />
            </div>
            <div className="mb-5 flex flex-col">
              <label className="mb-2 font-semibold text-[#222]">Password</label>
              <input
                type="password"
                required
                className="w-full px-3 py-3 border border-[#e0e0e0] dark:border-gray-700 rounded bg-white dark:bg-gray-800 text-[#222] dark:text-white font-[Outfit,sans-serif] box-border focus:outline-none focus:border-[#d4af37] transition-colors duration-300"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#2c2c2c] hover:bg-[#d4af37] text-white font-semibold px-8 py-4 rounded text-lg transition-colors duration-300 cursor-pointer flex items-center justify-center mt-2"
            >
              Sign Up
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default Signup;
