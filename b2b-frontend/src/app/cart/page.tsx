"use client";

import { useState, useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { items, removeItem, increaseQuantity, decreaseQuantity, clearCart } = useCartStore();

  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!mounted) {
    return (
      <div className="pt-28 px-4 max-w-6xl mx-auto pb-20">
        <div className="animate-pulse space-y-8">
          <div className="h-10 w-48 bg-slate-100 rounded-lg"></div>
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-4">
              <div className="h-40 bg-slate-100 rounded-3xl"></div>
              <div className="h-40 bg-slate-100 rounded-3xl"></div>
            </div>
            <div className="h-60 bg-slate-100 rounded-3xl"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 px-4 max-w-6xl mx-auto pb-20">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            Your <span className="text-orange-500">Cart</span>
          </h1>
          <p className="text-slate-500 font-medium mt-1">
            {items.length} {items.length === 1 ? 'item' : 'items'} ready for checkout
          </p>
        </div>
        {items.length > 0 && (
          <button 
            onClick={clearCart}
            className="text-xs font-black uppercase tracking-widest text-rose-500 hover:text-rose-600 transition-colors flex items-center gap-2"
          >
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[3rem] p-20 text-center">
          <div className="w-24 h-24 bg-white rounded-full shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-8 text-slate-300">
            <ShoppingBag size={48} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-4">Your cart is empty</h2>
          <p className="text-slate-500 mb-10 max-w-xs mx-auto">Looks like you haven't added anything to your cart yet.</p>
          <Link
            href="/products"
            className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 inline-flex items-center gap-3 active:scale-95"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div
                key={item._id}
                className="bg-white border border-slate-100 rounded-[2rem] p-6 shadow-xl shadow-slate-200/50 flex flex-col sm:flex-row items-center gap-6 group hover:shadow-2xl hover:border-slate-200 transition-all"
              >
                <div className="w-32 h-32 bg-slate-50 rounded-2xl overflow-hidden flex-shrink-0">
                  {item.image && (
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  )}
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-xl font-black text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-orange-500 font-black text-lg mb-4">₹ {item.price}</p>
                  
                  <div className="flex items-center justify-center sm:justify-start gap-4">
                    <div className="flex items-center bg-slate-50 rounded-xl p-1 border border-slate-100">
                      <button 
                        onClick={() => decreaseQuantity(item._id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-900 hover:bg-white transition-all"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-10 text-center font-black text-slate-900 tabular-nums">{item.quantity}</span>
                      <button 
                        onClick={() => increaseQuantity(item._id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-900 hover:bg-white transition-all"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => removeItem(item._id)}
                      className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                <div className="text-right sm:pr-4">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-1">Subtotal</p>
                  <p className="text-2xl font-black text-slate-900">₹ {item.price * item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl shadow-slate-900/40 sticky top-32">
              <h2 className="text-2xl font-black mb-8 tracking-tight">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-slate-400 font-bold">
                  <span>Subtotal</span>
                  <span>₹ {totalAmount}</span>
                </div>
                <div className="flex justify-between text-slate-400 font-bold">
                  <span>Shipping</span>
                  <span className="text-emerald-400 uppercase text-xs tracking-widest mt-1">Free</span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-8 mb-10">
                <div className="flex justify-between items-center">
                  <span className="font-black uppercase tracking-[0.2em] text-xs">Total Amount</span>
                  <span className="text-4xl font-black text-orange-500">₹ {totalAmount}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full bg-white text-slate-900 py-5 rounded-2xl font-black hover:bg-orange-500 hover:text-white transition-all shadow-xl shadow-black/20 flex items-center justify-center gap-3 text-lg group active:scale-95"
              >
                Checkout Now
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <p className="text-center text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-8">
                Secure SSL Encrypted Checkout
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Minus({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
}

function Plus({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
}