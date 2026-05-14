import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/page";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock user login
    const user = {
      name: email.split("@")[0],
      email: email,
      profilePic: "https://i.pravatar.cc/150?img=11",
      joinDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      orders: Math.floor(Math.random() * 10),
    };
    localStorage.setItem("authUser", JSON.stringify(user));
    navigate("/profile");
  };
  return (
    <div className="flex flex-col min-h-screen font-[Outfit,sans-serif] bg-white dark:bg-gray-900 text-[#222] dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="flex-1 px-[5%] py-10">
        <div className="max-w-[500px] mx-auto bg-[#f9f9f9] dark:bg-[#1a1a1a] p-10 rounded-lg border border-[#f0f0f0] dark:border-[#333] transition-colors duration-300">
          <h2 className="font-['Playfair_Display',serif] text-3xl text-[#2c2c2c] dark:text-white text-center mb-8">
            Login
          </h2>
          <form onSubmit={handleLogin} className="flex flex-col gap-6">
            <div className="mb-5 flex flex-col">
              <label className="mb-2 font-semibold text-[#222]">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-[#e0e0e0] dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-[#222] dark:text-white font-[Outfit,sans-serif] box-border focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all duration-300"
              />
            </div>
            <div className="mb-5 flex flex-col">
              <label className="mb-2 font-semibold text-[#222]">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-[#e0e0e0] dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-[#222] dark:text-white font-[Outfit,sans-serif] box-border focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all duration-300"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#2c2c2c] hover:bg-[#d4af37] text-white font-semibold px-8 py-4 rounded text-lg transition-colors duration-300 cursor-pointer flex items-center justify-center mt-2"
            >
              Login
            </button>
          </form>
          <p className="text-center mt-5 text-[#555] dark:text-gray-300">
            Don't have an account?{" "}
            <Link to="/signup" className="text-[#d4af37] hover:underline font-semibold">
              Sign Up
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}

export default Login;
