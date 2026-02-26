import { Search, User, ShoppingCart, Menu } from "lucide-react";
import { Link } from "react-router-dom";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 font-sans">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-7xl gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <Link to="/" className="flex items-center">
            <span className="text-[#FF3333] font-bold text-3xl tracking-tighter">Z2U</span>
          </Link>
        </div>

        {/* Search Bar - Added as requested */}
        <div className="hidden md:flex flex-1 max-w-2xl mx-4">
            <div className="relative w-full">
                <input 
                    type="text" 
                    placeholder="Search..." 
                    className="w-full border border-gray-300 rounded pl-4 pr-10 py-2 text-sm focus:outline-none focus:border-[#FF3333]"
                />
                <button className="absolute right-0 top-0 h-full px-3 text-gray-500 hover:text-[#FF3333]">
                    <Search className="w-5 h-5" />
                </button>
            </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden md:flex items-center gap-1 text-sm text-gray-600 cursor-pointer hover:text-gray-900 border border-gray-200 rounded px-2 py-1 bg-gray-50">
            <div className="w-4 h-4 rounded-full bg-green-600 border border-white ring-1 ring-gray-200 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1/2 bg-[#FF3333]"></div>
            </div>
            <span className="font-medium">EN</span>
            <span className="mx-1 text-gray-300">|</span>
            <span className="font-medium">USD</span>
          </div>
          
          <Link to="/login" className="bg-[#FF3333] hover:bg-red-600 text-white px-5 py-1.5 rounded text-sm font-bold flex items-center gap-2 transition-colors shadow-sm">
            <User className="w-4 h-4" />
            Login
          </Link>
          
          <button className="md:hidden text-gray-600">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
      
      {/* Mobile Search - Visible only on mobile */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative w-full">
            <input 
                type="text" 
                placeholder="Search..." 
                className="w-full border border-gray-300 rounded pl-4 pr-10 py-2 text-sm focus:outline-none focus:border-[#FF3333]"
            />
            <button className="absolute right-0 top-0 h-full px-3 text-gray-500 hover:text-[#FF3333]">
                <Search className="w-5 h-5" />
            </button>
        </div>
      </div>
    </header>
  );
}
