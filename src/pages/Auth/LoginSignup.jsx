import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "./auth.css";

export default function LoginSignup() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="olive-auth flex flex-col items-center justify-center min-h-screen p-4 text-white">

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-5xl font-bold tracking-wider">
            <span className="bg-gradient-to-r from-[#8a9a6d] via-[#d4af37] to-[#8a9a6d] bg-clip-text text-transparent">
              OLIVE
            </span>
          </h1>
          <p className="text-xl text-[#d4af37] font-semibold mb-1">
            Built for Gamers
          </p>
          <p className="text-lg text-gray-300">
            Newest Gaming Hardware • Latest Collection
          </p>
        </div>

        <div className="olive-auth-panel rounded-2xl p-5 sm:p-8 border shadow-2xl">
          <div className="flex p-1 mb-8 bg-gray-900/50 rounded-xl">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
                isLogin
                  ? "bg-gradient-to-r from-[#7c8b5f] to-[#8a9a6d] shadow-lg"
                  : "hover:bg-gray-800"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
                !isLogin
                  ? "bg-gradient-to-r from-[#d4af37] to-[#b8941f] shadow-lg"
                  : "hover:bg-gray-800"
              }`}
            >
              Sign Up
            </button>
          </div>

          <form className="space-y-6">
            {!isLogin && (
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-300">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl focus:outline-none focus:border-[#7c8b5f] focus:ring-1 focus:ring-[#7c8b5f] transition-all duration-300"
                  placeholder="Enter your full name"
                />
              </div>
            )}

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-300">
                Email Address
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl focus:outline-none focus:border-[#7c8b5f] focus:ring-1 focus:ring-[#7c8b5f] transition-all duration-300"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-300">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl focus:outline-none focus:border-[#7c8b5f] focus:ring-1 focus:ring-[#7c8b5f] pr-12 transition-all duration-300"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute text-gray-400 transform -translate-y-1/2 right-4 top-1/2 hover:text-white"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-300">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl focus:outline-none focus:border-[#7c8b5f] focus:ring-1 focus:ring-[#7c8b5f] pr-12 transition-all duration-300"
                    placeholder="Confirm your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute text-gray-400 transform -translate-y-1/2 right-4 top-1/2 hover:text-white"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>
            )}

            {isLogin && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="rounded border-gray-600 bg-gray-800 text-[#7c8b5f]"
                  />
                  <span className="text-sm text-gray-300">Remember me</span>
                </label>
                <Link
                  to="/forgot-password"
                  className="text-sm text-[#d4af37] hover:text-[#f0c660] transition-colors duration-300"
                >
                  Forgot Password?
                </Link>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-[#7c8b5f] to-[#8a9a6d] hover:from-[#8a9a6d] hover:to-[#7c8b5f] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
            >
              {isLogin ? "Login to Your Account" : "Create Account"}
            </button>

            <div className="text-center">
              <p className="text-gray-400">
                {isLogin
                  ? "Don't have an account? "
                  : "Already have an account? "}
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-[#d4af37] hover:text-[#f0c660] font-semibold transition-colors duration-300"
                >
                  {isLogin ? "Sign Up" : "Login"}
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
