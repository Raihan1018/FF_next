import Link from "next/link";
import {
  RiDashboardLine,
  RiShoppingBag3Line,
  RiUserLine,
  RiSettings4Line,
} from "react-icons/ri";

export default function AdminLayout({ children }) {
  const menuItems = [
    { name: "Dashboard", icon: <RiDashboardLine />, href: "/admin" },
    { name: "Products", icon: <RiShoppingBag3Line />, href: "/admin/products" },
    { name: "Orders", icon: <RiUserLine />, href: "/admin/orders" },
    { name: "Settings", icon: <RiSettings4Line />, href: "/admin/settings" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col sticky top-0 h-screen">
        <div className="p-6 border-b border-slate-100">
          <span className="text-xl font-black text-green-600 tracking-tight">
            FASHODY <span className="text-slate-400">ADMIN</span>
          </span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-green-50 hover:text-green-600 transition-colors font-medium text-slate-600"
            >
              <span className="text-xl">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col">
        {/* TOP NAV */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-20">
          <h2 className="font-bold text-lg">Control Panel</h2>
          <div className="flex items-center gap-4">
            <div className="avatar placeholder">
              <div className="bg-slate-200 text-slate-600 rounded-full w-10">
                <span>AD</span>
              </div>
            </div>
          </div>
        </header>

        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
