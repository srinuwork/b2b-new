"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { ShoppingCart, Package, Home, LayoutDashboard, LogOut, User, Menu, X } from "lucide-react";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  const [mounted, setMounted] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const items = useCartStore((state) => state.items);
  const totalItems = mounted ? items.reduce((total, item) => total + item.quantity, 0) : 0;

  const confirmLogout = () => {
    signOut();
    setShowLogoutModal(false);
  };

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-border transition-all duration-300">
      <div className="responsive-container h-16 sm:h-20 flex justify-between items-center">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
            <Home size={18} className="sm:hidden" />
            <Home size={22} className="hidden sm:block" />
          </div>
          <span className="text-lg sm:text-xl font-black tracking-tight text-foreground">
            B2B <span className="text-primary">Store</span>
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/products" className="flex items-center gap-2 text-sm font-black text-muted-foreground hover:text-primary transition-colors">
            <Package size={18} />
            <span>Products</span>
          </Link>

          <Link href="/cart" className="relative flex items-center gap-2 text-sm font-black text-muted-foreground hover:text-primary transition-colors group">
            <div className="relative">
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-background shadow-sm animate-in zoom-in duration-300">
                  {totalItems}
                </span>
              )}
            </div>
            <span>Cart</span>
          </Link>

          {session ? (
            <div className="flex items-center gap-4 border-l border-border pl-4 ml-2">
              {(session.user as any)?.role === "admin" && (
                <div className="flex items-center gap-2">
                  <Link href="/admin/dashboard" className="flex items-center gap-2 text-sm font-black text-primary bg-primary/10 px-4 py-2 rounded-xl hover:bg-primary/20 transition-colors">
                    <LayoutDashboard size={18} />
                    <span>Admin</span>
                  </Link>
                  <Link href="/admin/orders" className="flex items-center gap-2 text-sm font-black text-primary bg-primary/10 px-4 py-2 rounded-xl hover:bg-primary/20 transition-colors">
                    <ShoppingCart size={18} />
                    <span>Orders</span>
                  </Link>
                </div>
              )}
              <button onClick={() => setShowLogoutModal(true)} className="flex items-center gap-2 text-sm font-black text-muted-foreground hover:text-rose-500 transition-colors px-3 py-2 rounded-xl hover:bg-rose-50">
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <Link href="/auth/login" className="flex items-center gap-2 text-sm font-black text-muted-foreground hover:text-primary transition-colors border-l border-border pl-4 ml-2">
              <User size={18} />
              <span>Login</span>
            </Link>
          )}
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex md:hidden items-center gap-3">
          <Link href="/cart" className="relative p-2 text-muted-foreground hover:text-primary transition-colors">
            <ShoppingCart size={22} />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-background shadow-sm">
                {totalItems}
              </span>
            )}
          </Link>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-muted-foreground hover:text-primary transition-colors bg-muted rounded-xl"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 sm:top-20 z-[60] bg-white dark:bg-[#0a0a0a] border-t border-border shadow-2xl overflow-y-auto">

          <div className="flex flex-col p-6 gap-3">
            <Link 
              href="/products" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-4 p-4 rounded-2xl bg-secondary text-lg font-bold text-foreground hover:bg-primary/10 hover:text-primary transition-all border border-border/50"
            >
              <div className="w-10 h-10 bg-background rounded-xl flex items-center justify-center shadow-sm border border-border">
                <Package size={20} className="text-primary" />
              </div>
              Products
            </Link>
            
            {session && (session.user as any)?.role === "admin" && (
              <>
                <Link 
                  href="/admin/dashboard" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-secondary text-lg font-bold text-foreground hover:bg-primary/10 hover:text-primary transition-all border border-border/50"
                >
                  <div className="w-10 h-10 bg-background rounded-xl flex items-center justify-center shadow-sm border border-border">
                    <LayoutDashboard size={20} className="text-primary" />
                  </div>
                  Admin Dashboard
                </Link>
                <Link 
                  href="/admin/orders" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-secondary text-lg font-bold text-foreground hover:bg-primary/10 hover:text-primary transition-all border border-border/50"
                >
                  <div className="w-10 h-10 bg-background rounded-xl flex items-center justify-center shadow-sm border border-border">
                    <ShoppingCart size={20} className="text-primary" />
                  </div>
                  Orders
                </Link>
              </>
            )}

            {!session ? (
              <Link 
                href="/auth/login" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-4 p-4 rounded-2xl bg-primary text-lg font-bold text-white shadow-lg shadow-primary/20 mt-4"
              >
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <User size={20} />
                </div>
                Login to Account
              </Link>
            ) : (
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowLogoutModal(true);
                }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 text-lg font-bold text-rose-500 mt-4 border border-rose-100 dark:border-rose-900/30"
              >
                <div className="w-10 h-10 bg-white dark:bg-card rounded-xl flex items-center justify-center shadow-sm">
                  <LogOut size={20} />
                </div>
                Logout
              </button>
            )}
          </div>
        </div>
      )}


      {/* LOGOUT MODAL */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="relative bg-white dark:bg-card rounded-[2.5rem] p-8 sm:p-10 max-w-sm w-full shadow-2xl border border-border animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-rose-50 dark:bg-rose-900/20 text-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
               <LogOut size={32} />
            </div>
            <h3 className="text-2xl font-black text-foreground text-center mb-2">Wait a second!</h3>
            <p className="text-muted-foreground text-center mb-8 font-medium">Are you sure you want to sign out?</p>
            <div className="flex flex-col gap-3">
              <button onClick={confirmLogout} className="w-full py-4 bg-rose-500 text-white rounded-2xl font-black hover:bg-rose-600 transition-all shadow-lg shadow-rose-500/25 active:scale-95">
                Yes, Sign Out
              </button>
              <button onClick={() => setShowLogoutModal(false)} className="w-full py-4 bg-muted text-muted-foreground rounded-2xl font-bold hover:bg-secondary transition-all active:scale-95">
                No, Stay Logged In
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}