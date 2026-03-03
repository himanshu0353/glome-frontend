import {
  Users,
  Shield,
  Calendar,
  LayoutGrid,
  LogOut,
  ChevronDown,
  ChevronRight,
  Circle
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isPlansOpen, setIsPlansOpen] = useState(false);

  // Auto-expand "All Plans" if a child route is active
  useEffect(() => {
    if (location.pathname.startsWith("/admin/events") || location.pathname === "/admin/categories") {
      setIsPlansOpen(true);
    }
  }, [location.pathname]);

  const menuItems = [
    {
      icon: Users,
      label: "User Management",
      path: "/admin/users"
    },
    {
      icon: Calendar,
      label: "All Plans",
      path: null,
      isParent: true,
      children: [
        { icon: Circle, label: "All Events", path: "/admin/events" },
        { icon: LayoutGrid, label: "Categories", path: "/admin/categories" },
      ]
    },
  ];

  return (
    <div className="w-64 h-[calc(100vh-5rem)] bg-[#0a0a0a] border-r border-[#c5a030]/20 flex flex-col font-sans fixed left-0 top-20 z-50 shadow-2xl">


      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
        {menuItems.map((item, index) => {
          if (item.isParent) {
            const isAnyChildActive = item.children.some(child => location.pathname === child.path);

            return (
              <div key={index} className="space-y-1">
                <button
                  onClick={() => setIsPlansOpen(!isPlansOpen)}
                  className={`w-full flex items-center justify-between px-5 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 group ${isAnyChildActive
                    ? "text-[#c5a030] bg-[#c5a030]/5"
                    : "text-[#c5a030]/60 hover:bg-[#c5a030]/10 hover:text-[#c5a030]"
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <item.icon size={20} className="group-hover:scale-110 transition-transform" />
                    {item.label}
                  </div>
                  {isPlansOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </button>

                {isPlansOpen && (
                  <div className="pl-12 space-y-1 animate-in fade-in slide-in-from-top-2 duration-200">
                    {item.children.map((child, childIndex) => {
                      const isChildActive = location.pathname === child.path;
                      return (
                        <button
                          key={childIndex}
                          onClick={() => navigate(child.path)}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-300 ${isChildActive
                            ? "text-black bg-[#c5a030] shadow-lg shadow-[#c5a030]/10"
                            : "text-[#c5a030]/40 hover:text-[#c5a030] hover:bg-white/5"
                            }`}
                        >
                          <child.icon size={isChildActive ? 8 : 6} fill={isChildActive ? "black" : "none"} />
                          {child.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          const isActive = location.pathname === item.path;
          return (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 group ${isActive
                ? "bg-[#c5a030] text-black shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                : "text-[#c5a030]/60 hover:bg-[#c5a030]/10 hover:text-[#c5a030]"
                }`}
            >
              <item.icon size={20} className={`${isActive ? "text-black" : "group-hover:scale-110 transition-transform"}`} />
              {item.label}
            </button>
          );
        })}
      </nav>
      {/* Bottom Actions */}
      <div className="p-6 border-t border-[#c5a030]/10">
        <button className="w-full flex items-center gap-4 px-5 py-3.5 rounded-xl text-sm font-semibold text-red-500/70 hover:bg-red-500/10 hover:text-red-500 transition-all duration-300">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
