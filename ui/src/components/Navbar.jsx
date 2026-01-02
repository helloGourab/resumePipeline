import React from "react";
import { Link } from "react-router-dom";
import { LayoutDashboard, UploadCloud, Plus } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="w-full bg-white border-b border-gray-200 py-3 px-6 flex justify-between items-center sticky top-0 z-50">
      <Link
        to="/"
        className="text-xl font-bold text-blue-600 flex items-center gap-2"
      >
        <UploadCloud size={24} />
        <span>Resume AI</span>
      </Link>

      <div className="flex items-center gap-4">
        {/* Ghost/Outlined Style for Upload */}
        <Link
          to="/"
          className="flex items-center gap-2 px-4 py-2 text-gray-600 font-medium hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <Plus size={18} />
          Upload
        </Link>

        {/* Solid Style for Dashboard */}
        <Link
          to="/dashboard"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all shadow-sm active:scale-95"
        >
          <LayoutDashboard size={18} />
          HR Dashboard
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
