import Link from "next/link";
import { isAdmin } from "@/app/auth/roles";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isUserAdmin = await isAdmin();

  if (!isUserAdmin) {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className="w-72 bg-[#0F172A] text-slate-300 p-8 flex flex-col shadow-2xl">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg shadow-lg shadow-orange-500/20"></div>
          <h1 className="text-xl font-black text-white tracking-tight">Admin<span className="text-orange-500">Hub</span></h1>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          {[
            { name: 'Dashboard', href: '/admin/dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
            { name: 'Products', href: '/admin/products', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
            { name: 'Categories', href: '/admin/categories', icon: 'M4 6h16M4 10h16M4 14h16M4 18h16' },
            { name: 'Orders', href: '/admin/orders', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
          ].map((item) => (
            <Link 
              key={item.name}
              href={item.href} 
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition-all font-medium group"
            >
              <svg className="w-5 h-5 text-slate-500 group-hover:text-orange-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="pt-6 border-t border-slate-800">
           <Link href="/" className="text-sm font-medium text-slate-500 hover:text-white transition-colors">← Back to Store</Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}