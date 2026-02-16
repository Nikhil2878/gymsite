import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const menuItems = [
  { name: "Home", path: "/" },
  { name: "Plans", path: "/plans" },
  { name: "Contact", path: "/contact" },
  { name: "About", path: "/about" },
  { name: "Gallery", path: "/gallery" },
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
          className="text-2xl font-extrabold tracking-wide text-primary cursor-pointer text-white"
        >
          Bahubali<span className="text-white"> Next</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 text-sm uppercase tracking-wider">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `relative transition ${
                  isActive
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}
                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] bg-primary transition-all duration-300
                      ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </ul>

        {/* JOIN NOW CTA */}
        <NavLink
          to="/plans"
          className={({ isActive }) =>
            `hidden md:block px-6 py-2 rounded-full font-semibold transition-all duration-300
            ${
              isActive
                ? "bg-primary text-black shadow-[0_0_30px_rgba(34,197,94,0.6)]"
                : "bg-primary/90 text-black hover:scale-105 hover:shadow-[0_0_25px_rgba(34,197,94,0.5)]"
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
        className={`md:hidden bg-black/95 backdrop-blur overflow-hidden transition-all duration-500
          ${open ? "max-h-72 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <ul className="flex flex-col items-center gap-8 py-8 text-lg">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-primary"
                  : "text-gray-300 hover:text-primary"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
