import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  // Check if user is logged in
  const user = JSON.parse(
    localStorage.getItem("saferoute-user")
  );

  // Logout Function
  function handleLogout() {

    localStorage.removeItem("saferoute-user");

    window.location.href = "/";

  }

  return (
    <nav className="sticky top-0 z-50 bg-[#080c14]/95 backdrop-blur border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-syne font-extrabold text-xl text-white no-underline"
        >
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-base">
            🛡
          </div>

          SafeRoute
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 list-none">

          <li>
            <Link
              to="/features"
              className="text-muted text-sm font-medium hover:text-white transition-colors no-underline"
            >
              Features
            </Link>
          </li>

          <li>
            <a
              href="#how-it-works"
              className="text-muted text-sm font-medium hover:text-white transition-colors no-underline"
            >
              How it works
            </a>
          </li>

          <li>
            <a
              href="#safety-map"
              className="text-muted text-sm font-medium hover:text-white transition-colors no-underline"
            >
              Safety Map
            </a>
          </li>

          {/* Show only when logged in */}
          {user && (
            <>
              <li>
                <Link
                  to="/dashboard"
                  className="text-muted text-sm font-medium hover:text-white transition-colors no-underline"
                >
                  Dashboard
                </Link>
              </li>

              <li>
                <Link
                  to="/contacts"
                  className="text-muted text-sm font-medium hover:text-white transition-colors no-underline"
                >
                  Contacts
                </Link>
              </li>
            </>
          )}

          {/* If NOT Logged In */}
          {!user ? (
            <>
              <li>
                <Link
                  to="/login"
                  className="text-muted text-sm font-medium hover:text-white transition-colors no-underline"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/register"
                  className="bg-accent text-white px-5 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition no-underline"
                >
                  Get Started
                </Link>
              </li>
            </>
          ) : (

            /* Logout Button */
            <li>
              <button
                onClick={handleLogout}
                className="bg-red-500/20 text-red-400 px-5 py-2 rounded-lg text-sm font-medium hover:bg-red-500/30 transition"
              >
                Logout
              </button>
            </li>

          )}

        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5"
        >
          <span
            className={`w-6 h-0.5 bg-white transition duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />

          <span
            className={`w-6 h-0.5 bg-white transition duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />

          <span
            className={`w-6 h-0.5 bg-white transition duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (

        <div className="md:hidden border-t border-white/10 bg-bg px-6 py-6">

          <ul className="flex flex-col gap-6 list-none">

            <li>
              <Link
                to="/features"
                onClick={() => setMenuOpen(false)}
                className="text-muted hover:text-white transition no-underline"
              >
                Features
              </Link>
            </li>

            <li>
              <a
                href="#how-it-works"
                className="text-muted hover:text-white transition no-underline"
              >
                How it works
              </a>
            </li>

            <li>
              <a
                href="#safety-map"
                className="text-muted hover:text-white transition no-underline"
              >
                Safety Map
              </a>
            </li>

            {/* Logged In Links */}
            {user && (
              <>
                <li>
                  <Link
                    to="/dashboard"
                    onClick={() => setMenuOpen(false)}
                    className="text-muted hover:text-white transition no-underline"
                  >
                    Dashboard
                  </Link>
                </li>

                <li>
                  <Link
                    to="/contacts"
                    onClick={() => setMenuOpen(false)}
                    className="text-muted hover:text-white transition no-underline"
                  >
                    Contacts
                  </Link>
                </li>
              </>
            )}

            {/* If NOT Logged In */}
            {!user ? (
              <>
                <li>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="text-muted hover:text-white transition no-underline"
                  >
                    Login
                  </Link>
                </li>

                <li>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="block w-full bg-accent text-white px-5 py-3 rounded-xl font-medium text-center no-underline"
                  >
                    Get Started
                  </Link>
                </li>
              </>
            ) : (

              /* Logout */
              <li>
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-500/20 text-red-400 px-5 py-3 rounded-xl font-medium hover:bg-red-500/30 transition"
                >
                  Logout
                </button>
              </li>

            )}

          </ul>

        </div>

      )}

    </nav>
  );
}