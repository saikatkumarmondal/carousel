// src/components/Navbar.jsx
import { Link, NavLink } from "react-router";
import { FaHome, FaUserPlus, FaSignInAlt, FaInfoCircle } from "react-icons/fa";

const Navbar = () => {
  const navItems = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-blue-500 font-semibold" : ""
          }
        >
          <FaHome className="inline mr-1" /> Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/signup"
          className={({ isActive }) =>
            isActive ? "text-blue-500 font-semibold" : ""
          }
        >
          <FaUserPlus className="inline mr-1" /> Signup
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/login"
          className={({ isActive }) =>
            isActive ? "text-blue-500 font-semibold" : ""
          }
        >
          <FaSignInAlt className="inline mr-1" /> Login
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-blue-500 font-semibold" : ""
          }
        >
          <FaInfoCircle className="inline mr-1" /> About
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-md px-4">
      <div className="navbar-start">
        {/* Mobile Dropdown */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            {navItems}
          </ul>
        </div>

        {/* Brand Logo */}
        <Link to="/" className="text-xl font-bold text-blue-600">
          MyApp
        </Link>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{navItems}</ul>
      </div>

      {/* Right Side */}
      <div className="navbar-end">
        <Link to="/signup" className="btn btn-sm btn-primary">
          Get Started
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
