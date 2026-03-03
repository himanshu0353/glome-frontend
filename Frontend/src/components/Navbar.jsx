import React from "react";
import { Bell, Shield } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-[#0a0a0a]/80 backdrop-blur-md text-white px-8 h-20 flex items-center justify-between border-b border-[#c5a030]/10 sticky top-0 z-40 transition-all duration-300">
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-3 font-semibold text-lg group cursor-pointer">
          <div className="bg-gradient-to-br from-[#c5a030] to-[#aa892e] p-2 rounded-xl shadow-[0_0_15px_rgba(212,175,55,0.2)] group-hover:scale-110 transition-transform duration-300">
            <Shield size={20} fill="black" className="text-black" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-[#c5a030] to-[#f2d48c] bg-clip-text text-transparent uppercase tracking-wider hidden sm:block">
            Admin Portal
          </span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2.5 bg-white/5 hover:bg-[#c5a030]/10 text-gray-400 hover:text-[#c5a030] rounded-xl transition-all duration-300 group">
          <Bell size={20} className="group-hover:shake" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#c5a030] rounded-full border-2 border-[#0a0a0a] shadow-[0_0_10px_rgba(212,175,55,0.5)]"></span>
        </button>

        <div className="flex items-center gap-4 pl-6 border-l border-white/10">
          <div className="text-right hidden md:block">
            <div className="text-sm font-bold text-white tracking-wide">Alex Morgan</div>
            <div className="text-[10px] text-[#c5a030] uppercase font-bold tracking-[0.1em] opacity-80">Super Admin</div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-br from-[#c5a030] to-[#aa892e] rounded-full blur opacity-30 group-hover:opacity-60 transition duration-300"></div>
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="User"
              className="relative h-10 w-10 rounded-full border-2 border-[#0a0a0a] object-cover ring-2 ring-[#c5a030]/20"
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
