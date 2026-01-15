import React from 'react';
import { Search, ShoppingBag, User, ChevronDown, MoveRight, Menu } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 h-[90px] bg-white border-b border-gray-100 z-50 px-4 md:px-10 flex items-center justify-between">
      {/* Left side: Logo and Explore */}
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-10 h-10 bg-[#1C43FE] rounded-lg flex items-center justify-center transition-transform duration-300">
            <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
          </div>
          <span className="text-[28px] font-extrabold text-[#131F34] tracking-tighter font-['Manrope']">Aluno</span>
        </div>

        <button className="hidden lg:flex items-center gap-2.5 px-4 py-2 hover:bg-gray-50 rounded-md text-[#131F34] font-bold text-[15px] transition-colors font-['Manrope']">
          <Menu size={18} strokeWidth={3} />
          <span>Explore</span>
        </button>
      </div>

      {/* Center: Navigation */}
      <nav className="hidden xl:flex items-center gap-8">
        {[
          { name: 'Home', hasChevron: true },
          { name: 'Courses', hasChevron: true },
          { name: 'Pages', hasChevron: true },
          { name: 'Blog', hasChevron: true }
        ].map((item) => (
          <div key={item.name} className="flex items-center gap-1 group cursor-pointer text-[#131F34] font-bold text-[15px] hover:text-[#1C43FE] transition-colors font-['Manrope']">
            <span>{item.name}</span>
            {item.hasChevron && <ChevronDown size={14} strokeWidth={3} className="group-hover:translate-y-0.5 transition-transform" />}
          </div>
        ))}
        <a href="#" className="text-[#131F34] font-bold text-[15px] hover:text-[#1C43FE] transition-colors font-['Manrope']">Contact Us</a>
      </nav>

      {/* Right side: Search, Cart, Profile, CTA */}
      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center relative group">
          <input 
            type="text" 
            placeholder="Search Courses" 
            className="pl-5 pr-12 py-3 bg-[#F6F9FF] border border-transparent rounded-full w-[260px] focus:outline-none focus:bg-white focus:border-[#1C43FE] text-[14px] font-medium transition-all"
          />
          <Search size={17} className="absolute right-5 text-gray-400 cursor-pointer group-hover:text-[#1C43FE] transition-colors" />
        </div>

        <div className="flex items-center gap-6 text-[#131F34]">
          <div className="relative cursor-pointer group">
            <ShoppingBag size={24} className="group-hover:text-[#1C43FE] transition-colors" />
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#1C43FE] text-white text-[10px] rounded-full flex items-center justify-center font-bold border-2 border-white">0</span>
          </div>
          <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-all group">
            <User size={20} className="text-gray-600 group-hover:text-[#1C43FE]" />
          </div>
        </div>

        <button className="hidden md:flex default-btn teal-btn">
          Register - It's Free
          <MoveRight size={18} strokeWidth={3} />
        </button>
      </div>
    </header>
  );
};

export default Header;