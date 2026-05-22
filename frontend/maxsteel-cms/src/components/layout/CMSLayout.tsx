import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Package, MessageSquare, FileText,
  LogOut, Menu, X, ShieldCheck, ChevronRight, Bot,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { useAuth } from "../../hooks/useAuth";

const navItems = [
  { label: "Dashboard",  href: "/cms",              icon: LayoutDashboard },
  { label: "Products",   href: "/cms/products",      icon: Package },
  { label: "Inquiries",  href: "/cms/inquiries",     icon: MessageSquare },
  { label: "Quotes",     href: "/cms/quotes",        icon: FileText },
  { label: "AI Tools",   href: "/cms/ai",            icon: Bot },
];

export function CMSLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  async function handleLogout() {
    await logout();
    navigate("/cms/login");
  }

  return (
    <div className="min-h-screen bg-[#f4f5f7] flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-[#000101] text-white flex flex-col transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Brand */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
          <div className="w-9 h-9 bg-[#00e3fd] flex items-center justify-center">
            <ShieldCheck className="text-black w-5 h-5" />
          </div>
          <div>
            <p className="font-black tracking-tighter text-lg leading-none">MAXSTEEL</p>
            <p className="text-[10px] font-mono text-[#00e3fd] uppercase tracking-widest">CMS Panel</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-6 px-3 space-y-1">
          {navItems.map(item => {
            const active = location.pathname === item.href ||
              (item.href !== "/cms" && location.pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all",
                  active
                    ? "bg-[#00e3fd] text-black"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon size={18} />
                {item.label}
                {active && <ChevronRight size={14} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-4 py-5 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-sm text-white/50 hover:text-red-400 transition-colors w-full px-4 py-3"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <button
            className="lg:hidden text-gray-500"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className="text-sm text-gray-500 font-mono hidden sm:block">
            {(location.pathname.replace("/cms", "").replace("/", " / ").toUpperCase() || "DASHBOARD")}
            {user?.email && (
              <span className="ml-3 text-gray-400">· {user.email}</span>
            )}
          </div>
          <a
            href="/"
            target="_blank"
            className="text-xs font-mono text-[#006875] hover:underline"
          >
            ↗ View Site
          </a>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
