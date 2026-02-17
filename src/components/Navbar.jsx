import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const menuItems = [
  { name: "Home", path: "/" },
  { name: "Plans", path: "/plans" },
  { name: "Gallery", path: "/gallery" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-extrabold tracking-wide cursor-pointer"
        >
          <span className="text-white">Bahubali</span>
          <span className="text-white"> Next</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 text-sm uppercase tracking-wider">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `group relative transition
                ${
                  isActive
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }`
              }
            >
              {item.name}
              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-primary transition-all duration-300
                group-hover:w-full ${
                  ({ isActive }) => (isActive ? "w-full" : "w-0")
                }`}
              />
            </NavLink>
          ))}
        </ul>

        {/* JOIN NOW (Desktop CTA) */}
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `hidden md:inline-flex items-center justify-center
            px-7 py-2.5 rounded-full font-semibold
            transition-all duration-300
            ${
              isActive
                ? "bg-gradient-to-r from-green-400 to-emerald-600 text-black shadow-[0_0_35px_rgba(34,197,94,0.7)] ring-2 ring-green-400/40"
                : "bg-gradient-to-r from-green-500 to-emerald-600 text-black hover:scale-105 hover:shadow-[0_0_30px_rgba(34,197,94,0.6)]"
            }`
          }
        >
          Join Now
        </NavLink>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5"
        >
          <span className={`h-[2px] w-6 bg-white transition ${open && "rotate-45 translate-y-2"}`} />
          <span className={`h-[2px] w-6 bg-white transition ${open && "opacity-0"}`} />
          <span className={`h-[2px] w-6 bg-white transition ${open && "-rotate-45 -translate-y-2"}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-black/95 backdrop-blur transition-all duration-500
        ${open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"} overflow-hidden`}
      >
        <ul className="flex flex-col items-center gap-6 py-8 text-lg">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `transition font-medium
                ${
                  isActive
                    ? "text-white scale-105"
                    : "text-gray-300 hover:text-primary"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          {/* Mobile Join Now */}
          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 px-10 py-3 rounded-full font-semibold
            bg-gradient-to-r from-green-500 to-emerald-600 text-black
            shadow-[0_0_30px_rgba(34,197,94,0.6)]"
          >
            Join Now
          </NavLink>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
