import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    const user = {
      name: formData.name,
      email: formData.email,
      profilePic: "https://i.pravatar.cc/150?img=5",
      joinDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      orders: 0,
    };
    localStorage.setItem("authUser", JSON.stringify(user));
    navigate("/profile");
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 text-[#222] dark:text-white font-[Outfit,sans-serif] transition-colors duration-300">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-[5%] py-10">
        <div className="bg-[#f9f9f9] dark:bg-[#1a1a1a] p-8 rounded-lg shadow-md w-full max-w-md border border-[#f0f0f0] dark:border-[#333] transition-colors duration-300">
          <h2 className="font-['Playfair_Display',serif] text-3xl text-center text-[#2c2c2c] dark:text-white mb-6">
            Create an Account
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="name">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded focus:outline-none focus:border-[#d4af37] bg-white dark:bg-gray-800 text-black dark:text-white"
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="email">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded focus:outline-none focus:border-[#d4af37] bg-white dark:bg-gray-800 text-black dark:text-white"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="password">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded focus:outline-none focus:border-[#d4af37] bg-white dark:bg-gray-800 text-black dark:text-white"
                placeholder="Create a password"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="confirmPassword">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded focus:outline-none focus:border-[#d4af37] bg-white dark:bg-gray-800 text-black dark:text-white"
                placeholder="Confirm your password"
              />
            </div>
            <button
              type="submit"
              className="mt-4 bg-[#2c2c2c] hover:bg-[#d4af37] dark:bg-[#d4af37] dark:hover:bg-[#c79624] text-white font-semibold py-3 rounded transition-colors duration-300 cursor-pointer"
            >
              Register
            </button>
          </form>
          <div className="mt-6 text-center text-sm">
            <p>
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#d4af37] font-semibold hover:underline"
              >
                Login here
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Register;
