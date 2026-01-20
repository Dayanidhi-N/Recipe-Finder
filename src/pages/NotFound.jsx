import { useNavigate } from "react-router-dom";
import logo from "../assets/finder_logo.png";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-full bg-[#d9d9de] flex items-center justify-center">
      <div className="text-center">
        {/* Logo */}
        <img src={logo} alt="Recipe Finder" className="w-28 mx-auto mb-6" />

        {/* 404 */}
        <h1 className="text-6xl font-extrabold text-yellow-500">404</h1>

        <p className="mt-2 text-lg text-gray-700">Page not found</p>

        {/* Button */}
        <button
          onClick={() => navigate("/")}
          className="
            mt-8
            px-10 py-3
            rounded-full
            text-lg font-semibold
            text-white
            bg-gradient-to-r from-yellow-400 to-green-500
            shadow-lg
            cursor-pointer
            transition-all duration-300
            hover:scale-105 hover:shadow-xl
            active:scale-95
          "
        >
          Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
