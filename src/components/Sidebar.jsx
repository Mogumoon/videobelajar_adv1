import { Link, useLocation } from "react-router-dom";
import { LayoutGrid, Package, Users } from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path
      ? "bg-orange-100 text-orange-600"
      : "text-gray-700";
  };

  return (
    <aside className="hidden md:block w-48 bg-white shadow-md fixed h-screen pt-16 left-0 top-0">
      <div className="p-4">
        <nav className="space-y-2">
          <Link
            to="/dashboard"
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive(
              "/dashboard",
            )}`}
          >
            <LayoutGrid size={20} />
            <span>Dashboard</span>
          </Link>
          <Link
            to="/products"
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive(
              "/products",
            )}`}
          >
            <Package size={20} />
            <span>Products</span>
          </Link>
          <Link
            to="/users"
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive(
              "/users",
            )}`}
          >
            <Users size={20} />
            <span>Users</span>
          </Link>
        </nav>
      </div>

      <div className="absolute bottom-4 left-4 text-xs text-gray-500">
        © 2026 Admin Panel
      </div>
    </aside>
  );
};

export default Sidebar;
