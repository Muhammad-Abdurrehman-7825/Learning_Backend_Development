
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import BottomPlayer from "../player/BottomPlayer";
import {
  Disc3,
  Home,
  Mic2,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

export default function AppLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const desktopLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
      isCollapsed ? "justify-center px-0" : ""
    } ${
      isActive
        ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
        : "text-zinc-400 hover:text-white hover:bg-zinc-900"
    }`;

  const mobileTabClass = ({ isActive }) =>
    `flex-1 flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium transition ${
      isActive ? "text-emerald-400" : "text-zinc-400 hover:text-zinc-200"
    }`;

  return (
    <div className="h-[100dvh] overflow-hidden bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Mobile Top Header (Visible only below md) */}
      <header className="md:hidden shrink-0 flex items-center justify-between px-4 py-3 bg-zinc-900/80 backdrop-blur-md border-b border-zinc-800/80">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Disc3 className="w-4 h-4" />
          </div>
          <span className="text-base font-bold tracking-tight">Audion</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <div className="text-right">
            <p className="text-xs font-semibold leading-none">{user?.name || user?.username}</p>
            <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold">
              {user?.role}
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            className="p-2 rounded-lg bg-zinc-900 text-zinc-400 hover:text-red-400 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Upper Workspace: Desktop Sidebar + Scrollable Main Content */}
      <div className="flex-1 flex flex-col md:flex-row min-h-0">
        {/* Desktop Collapsible Sidebar (Hidden on Mobile) */}
        <aside
          className={`hidden md:flex bg-zinc-900/60 border-r border-zinc-800/80 p-4 flex-col justify-between shrink-0 transition-all duration-300 ${
            isCollapsed ? "w-20" : "w-64"
          }`}
        >
          <div>
            <div
              className={`flex items-center mb-8 ${
                isCollapsed ? "justify-center" : "justify-between"
              }`}
            >
              <Link
                to="/"
                title="Audion Home"
                className="flex items-center gap-2.5 overflow-hidden"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Disc3 className="w-5 h-5" />
                </div>
                {!isCollapsed && (
                  <span className="text-lg font-bold tracking-tight truncate">
                    Audion
                  </span>
                )}
              </Link>

              {!isCollapsed && (
                <button
                  type="button"
                  onClick={() => setIsCollapsed(true)}
                  title="Collapse sidebar"
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition cursor-pointer"
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>
              )}
            </div>

            {isCollapsed && (
              <div className="flex justify-center mb-4">
                <button
                  type="button"
                  onClick={() => setIsCollapsed(false)}
                  title="Expand sidebar"
                  className="p-2 rounded-lg text-zinc-400 hover:text-emerald-400 hover:bg-zinc-800/80 transition cursor-pointer"
                >
                  <PanelLeftOpen className="w-4 h-4" />
                </button>
              </div>
            )}

            <nav className="flex flex-col gap-1.5">
              <NavLink to="/home" title="Discover & Search" className={desktopLinkClass}>
                <Home className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span className="truncate">Discover &amp; Search</span>}
              </NavLink>

              {user?.role === "artist" && (
                <NavLink to="/studio" title="Creator Studio" className={desktopLinkClass}>
                  <Mic2 className="w-4 h-4 shrink-0" />
                  {!isCollapsed && <span className="truncate">Creator Studio</span>}
                </NavLink>
              )}
            </nav>
          </div>

          <div
            className={`pt-5 mt-5 border-t border-zinc-800/80 flex items-center ${
              isCollapsed ? "justify-center" : "justify-between"
            }`}
          >
            {!isCollapsed && (
              <div className="truncate pr-2">
                <p className="text-sm font-semibold truncate">
                  {user?.name || user?.username}
                </p>
                <span className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
                  {user?.role}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              className="p-2 rounded-lg bg-zinc-900 hover:bg-red-500/15 text-zinc-400 hover:text-red-400 transition cursor-pointer shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </aside>

        {/* Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto px-4 py-5 sm:p-8">
          <div className="max-w-6xl mx-auto pb-4">{children}</div>
        </main>
      </div>

      {/* Persistent Docked Audio Player */}
      <BottomPlayer />

      {/* Mobile Bottom Navigation Bar (Visible only below md) */}
      <nav className="md:hidden shrink-0 flex items-center bg-zinc-950 border-t border-zinc-800/90 px-2 py-1">
        <NavLink to="/home" className={mobileTabClass}>
          <Home className="w-5 h-5" />
          <span>Discover</span>
        </NavLink>

        {user?.role === "artist" && (
          <NavLink to="/studio" className={mobileTabClass}>
            <Mic2 className="w-5 h-5" />
            <span>Studio</span>
          </NavLink>
        )}
      </nav>
    </div>
  );
}



