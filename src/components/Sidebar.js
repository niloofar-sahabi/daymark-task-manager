import React from "react";
import {
  LayoutDashboard,
  Calendar,
  Folder,
  Layers,
  Settings,
  ChevronRight,
  User,
  CheckCircle,
} from "lucide-react";

function Sidebar({
  currentView,
  setCurrentView,
  userName,
  setUserName,
  isOpen,
  setIsOpen,
}) {
  const menuItems = [
    { id: "Overview", label: "Overview", icon: LayoutDashboard },
    { id: "Dashboard", label: "Dashboard", icon: Layers },
    { id: "Projects", label: "Projects", icon: Folder },
    { id: "Calendar", label: "Calendar", icon: Calendar },
    { id: "Settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside
      className={`
      fixed inset-y-0 left-0 z-30 w-64 flex flex-col border-r border-slate-100 bg-white px-4 py-5 transition-transform duration-300 ease-in-out
      lg:relative lg:translate-x-0 
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
    `}
    >
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-lg text-violet-700">
          <CheckCircle size={24} />
        </div>
        <div className="overflow-hidden">
          <h1 className="font-bold text-slate-800 truncate">Daymark</h1>
          <p className="text-xs text-slate-400">Personal Workspace</p>
        </div>
      </div>

      <nav className="space-y-1 flex-1">
        <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Menu
        </p>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setCurrentView(item.id);
              if (window.innerWidth < 1024) setIsOpen(false);
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-sm transition ${
              currentView === item.id
                ? "bg-violet-50 font-semibold text-violet-700"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <item.icon
              size={18}
              className={
                currentView === item.id ? "text-violet-700" : "text-slate-400"
              }
            />
            {item.label}
            {currentView === item.id && (
              <ChevronRight size={14} className="ml-auto text-violet-700" />
            )}
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-50">
        <div className="flex items-center gap-3 px-2">
          <div className="h-9 w-9 shrink-0 rounded-full bg-gradient-to-tr from-violet-400 to-pink-400 flex items-center justify-center text-white font-bold">
            {userName ? userName[0].toUpperCase() : <User size={20} />}
          </div>
          <div className="flex-1 min-w-0">
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Your name..."
              className="w-full bg-transparent text-sm font-semibold text-slate-700 outline-none focus:text-violet-600"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
