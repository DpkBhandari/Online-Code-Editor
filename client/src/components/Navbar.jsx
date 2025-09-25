import { useState } from "react";
import Logo from "../assets/remote.png";
import { FaBars, FaTimes } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", to: "/" },
    { name: "Services", to: "/services" },
    { name: "About", to: "/about" },
    { name: "User", to: "/user" },
  ];

  return (
    <nav className="relative w-full flex items-center justify-between p-4 bg-gray-100 shadow-md">
      <NavLink to="/" className="flex items-center gap-4">
        <img src={Logo} alt="Online Code Editor logo" className="h-10" />{" "}
        <h1 className="text-2xl font-bold"> Online Code Editor</h1>
      </NavLink>

      <div className="md:hidden">
        {menuOpen ? (
          <FaTimes size={28} onClick={() => setMenuOpen(false)} />
        ) : (
          <FaBars size={28} onClick={() => setMenuOpen(true)} />
        )}
      </div>

      <ul
        className={`flex flex-col md:flex-row md:items-center md:gap-6 
      ${menuOpen ? "flex" : "hidden"} md:flex 
      absolute md:static top-16 right-0 w-full md:w-auto 
      bg-amber-400 md:bg-transparent p-4 md:p-0`}
      >
        {links.map((link) => (
          <li key={link.name} className="my-2 md:my-0">
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                `text-lg text-black font-medium hover:text-blue-500 ${
                  isActive ? "text-blue-500" : ""
                }`
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          </li>
        ))}

        <NavLink to="/register">
          <button className="h-auto w-auto text-white bg-blue-500 hover:bg-blue-400 p-4  rounded-sm ">
            Get Started
          </button>
        </NavLink>
      </ul>
    </nav>
  );
}
