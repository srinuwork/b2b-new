"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cartStore";

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();

  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const totalAmount = items.reduce(
    (sum: number, item: any) => sum + item.price * item.quantity,
    0
  );

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        customerName,
        email,
        phone,
        address,
        totalAmount,
        items: items.map((item: any) => ({
          productName: item.title,
          price: item.price,
          quantity: item.quantity,
        })),
      }),
    });

    if (res.ok) {
      clearCart();
      alert("Order Placed Successfully");
      window.location.href = "/checkout/success";
    } else {
      alert("Failed to place order");
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-black text-slate-900 mb-10 tracking-tight">
        Checkout <span className="text-orange-500">Process</span>
      </h1>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* FORM */}
        <div className="lg:col-span-2">
          <form
            onSubmit={handlePlaceOrder}
            className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all text-slate-900 font-semibold"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all text-slate-900 font-semibold"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number</label>
              <input
                type="text"
                placeholder="+91 98765 43210"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all text-slate-900 font-semibold"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Shipping Address</label>
              <textarea
                placeholder="123 Street Name, City, Country"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all text-slate-900 font-semibold"
                rows={4}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-slate-900 text-white px-10 py-5 rounded-2xl font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 active:scale-[0.98] flex items-center justify-center gap-3 text-lg uppercase tracking-widest"
              >
                Place Secure Order
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </form>
        </div>

        {/* ORDER SUMMARY */}
        <div className="lg:col-span-1">
          <div className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-2xl shadow-slate-900/40 h-fit sticky top-10">
            <h2 className="text-2xl font-black mb-8 tracking-tight">Order Summary</h2>

            <div className="space-y-6">
              {items.map((item: any) => (
                <div key={item._id} className="flex justify-between items-start group">
                  <div className="space-y-1">
                    <p className="font-bold text-slate-100 line-clamp-1">{item.title}</p>
                    <p className="text-xs text-slate-400 font-black uppercase tracking-widest">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-bold text-orange-400 whitespace-nowrap ml-4">
                    ₹ {item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="flex justify-between items-center mb-6">
                <span className="text-slate-400 font-bold uppercase tracking-[0.2em] text-xs">Total Amount</span>
                <span className="text-3xl font-black text-orange-500">₹ {totalAmount}</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.9L10 1.55l7.834 3.35a1 1 0 01.566.9V10c0 5.185-3.047 9.403-7.534 10.8a1 1 0 01-.666 0C5.547 20.403 2.5 16.185 2.5 10V5.8a1 1 0 01.566-.9zM10 11a1 1 0 00-1 1v2a1 1 0 102 0v-2a1 1 0 00-1-1zm0-7a1 1 0 011 1v3a1 1 0 11-2 0V5a1 1 0 011-1z" clipRule="evenodd" /></svg>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Secure B2B Payment Guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}