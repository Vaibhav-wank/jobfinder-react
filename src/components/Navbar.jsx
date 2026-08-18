import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaBriefcase,
  FaBars,
  FaTimes,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");

    closeMenu();

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <div className="navbar-container">

        {/* Logo */}

        <Link
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
        >
          <FaBriefcase />
          <span>JobFinder</span>
        </Link>

        {/* Navigation */}

        <div
          className={`nav-links ${
            menuOpen ? "mobile-open" : ""
          }`}
        >

          <NavLink
            to="/"
            end
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/jobs"
            onClick={closeMenu}
          >
            Find Jobs
          </NavLink>

          <NavLink
            to="/applications"
            onClick={closeMenu}
          >
            My Applications
          </NavLink>

          <NavLink
            to="/employer"
            onClick={closeMenu}
          >
            For Employers
          </NavLink>

          {/* Mobile User Section */}

          <div className="mobile-nav-buttons">

            {isLoggedIn ? (

              <>
                <div className="nav-user">

                  <FaUserCircle />

                  <span>
                    {user?.name || "User"}
                  </span>

                </div>

                <button
                  className="logout-btn"
                  onClick={handleLogout}
                >
                  <FaSignOutAlt />
                  Logout
                </button>
              </>

            ) : (

              <>
                <Link
                  to="/login"
                  className="login-btn"
                  onClick={closeMenu}
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="register-btn"
                  onClick={closeMenu}
                >
                  Register
                </Link>
              </>

            )}

          </div>

        </div>

        {/* Desktop User Section */}

        <div className="desktop-nav-buttons">

          {isLoggedIn ? (

            <>
              <div className="nav-user">

                <FaUserCircle />

                <span>
                  {user?.name || "User"}
                </span>

              </div>

              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                <FaSignOutAlt />
                Logout
              </button>
            </>

          ) : (

            <>
              <Link
                to="/login"
                className="login-btn"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="register-btn"
              >
                Register
              </Link>
            </>

          )}

        </div>

        {/* Mobile Menu Button */}

        <button
          className="mobile-menu-btn"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? (
            <FaTimes />
          ) : (
            <FaBars />
          )}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;