import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import finder_logo from "../assets/finder_logo.png";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [searchdish, setSearchDish] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!searchdish.trim()) {
      return;
    }
    navigate(`/search?q=${encodeURIComponent(searchdish)}`);
  };

  // Desktop NavLink with underline for active tab
  const navLinkClass = ({ isActive }) =>
    `relative px-2 font-medium transition-colors ${
      isActive
        ? "text-[#E8CF4D] md:after:absolute md:after:left-0 md:after:-bottom-1 md:after:h-[2px] md:after:w-full md:after:bg-[#E8CF4D]"
        : "text-white hover:text-[#E8CF4D]"
    }`;

  // Mobile NavLink (active = color only)
  const mobileLinkClass = ({ isActive }) =>
    `block px-4 py-4 text-base font-medium transition-colors ${
      isActive ? "text-[#E8CF4D]" : "text-white hover:text-[#E8CF4D]"
    }`;

  return (
    <header className="bg-emerald-900 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={finder_logo}
              alt="Recipe Finder"
              className="w-[110px] md:w-[130px] h-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={navLinkClass}>
              Categories
            </NavLink>
            <NavLink to="/favourites" className={navLinkClass}>
              Favourites
            </NavLink>

            <div>
              <form
                className="flex items-center gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSearch();
                }}
              >
                <input
                  type="text"
                  placeholder="Search recipes"
                  className="bg-white px-3 py-2 rounded-lg text-sm outline-none text-gray-800 w-56"
                  onChange={(e) => setSearchDish(e.target.value)}
                  value={searchdish}
                />
                <button
                  type="submit"
                  className="bg-[#4CB056] text-white px-4 py-2 rounded-lg hover:opacity-90 cursor-pointer"
                  onClick={() => handleSearch()}
                >
                  Search
                </button>
              </form>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white text-2xl"
            onClick={() => setOpen(true)}
          >
            <HiMenuAlt3 />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black/30 transition-opacity ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      >
        {/* Mobile Sidebar */}
        <div
          className={`absolute right-0 top-0 h-full w-[70%] max-w-xs
            bg-emerald-900/95 backdrop-blur-xl
            transform transition-transform duration-300 ease-in-out
            ${open ? "translate-x-0" : "translate-x-full"}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <div className="flex justify-end px-4 py-4">
            <button
              onClick={() => setOpen(false)}
              className="text-white text-2xl"
            >
              <HiX />
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col divide-y divide-white/15">
            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className={mobileLinkClass}
            >
              Categories
            </NavLink>
            <NavLink
              to="/favourites"
              onClick={() => setOpen(false)}
              className={mobileLinkClass}
            >
              Favourites
            </NavLink>

            {/* Search Section */}
            <div className="px-4 py-4 border-t border-white/15">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSearch();
                }}
                className="flex flex-col gap-3"
              >
                <input
                  type="search"
                  placeholder="Search recipes"
                  className="w-full px-3 py-2 rounded-lg bg-white text-gray-800 outline-none placeholder-gray-400"
                  value={searchdish}
                  onChange={(e) => setSearchDish(e.target.value)}
                />

                <button
                  type="submit"
                  className="w-full px-3 py-2 rounded-lg bg-[#4CB056] text-white font-medium hover:opacity-90 transition"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
