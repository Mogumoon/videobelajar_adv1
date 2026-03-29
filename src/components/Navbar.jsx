import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { authService } from "../utils/auth";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();
  const isAuth = authService.isAuthenticated();

  const handleLogout = () => {
    authService.logout();
    setShowMenu(false);
    setShowMobileMenu(false);
    navigate("/");
    window.location.reload();
  };

  const handleAvatarClick = () => {
    setShowMenu((prev) => !prev);
  };

  const closeMenu = () => {
    setShowMenu(false);
  };

  return (
    <nav className="bg-white shadow-md fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Text Only */}
          <Link to="/" className="flex items-center">
            <span className="font-bold text-xl text-orange-500">
              videobelajar
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-4 relative">
            <Link
              to="/"
              className="text-gray-600 hover:text-orange-500 transition-colors"
            >
              Home
            </Link>
            {isAuth ? (
              <div className="relative">
                <button
                  onClick={handleAvatarClick}
                  className="h-10 w-10 rounded-full bg-orange-500 text-white font-bold text-sm flex items-center justify-center"
                  aria-label="User menu"
                >
                  A
                </button>

                {showMenu && (
                  <div
                    className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
                    onMouseLeave={closeMenu}
                  >
                    <Link
                      to="/dashboard"
                      onClick={() => setShowMenu(false)}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Admin Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-orange-500 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden text-gray-600 hover:text-orange-500"
          >
            {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {showMobileMenu && (
          <div className="md:hidden border-t border-gray-200 py-4 space-y-2">
            <Link
              to="/"
              onClick={() => setShowMobileMenu(false)}
              className="block px-4 py-2 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-lg"
            >
              Home
            </Link>
            {isAuth ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setShowMobileMenu(false)}
                  className="block px-4 py-2 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-lg"
                >
                  Admin Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-lg"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setShowMobileMenu(false)}
                  className="block px-4 py-2 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-lg"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setShowMobileMenu(false)}
                  className="block px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
