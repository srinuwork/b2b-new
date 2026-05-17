"use client";

import { useCartStore } from "@/store/cartStore";
import { ShoppingCart, Plus, Minus } from "lucide-react";

interface ProductProps {
    _id: string;
    title: string;
    price: number;
    image: any;
}

export default function AddToCartButton({
    _id,
    title,
    price,
    image,
}: ProductProps) {
    const {
        items,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
    } = useCartStore();

    const cartItem = items.find(
        (item: any) => item._id === _id
    );

    return (
        <div className="mt-8">
            {!cartItem ? (
                <button
                    onClick={() =>
                        addToCart({
                            _id,
                            title,
                            price,
                            image,
                            quantity: 1,
                        })
                    }
                    className="w-full sm:w-auto bg-orange-500 text-white px-8 py-4 rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3"
                >
                    <ShoppingCart size={20} />
                    Add To Cart
                </button>
            ) : (
                <div className="flex items-center bg-slate-50 rounded-2xl p-1.5 w-fit border border-slate-100 shadow-sm">
                    <button
                        onClick={() => decreaseQuantity(_id)}
                        className="w-11 h-11 flex items-center justify-center rounded-xl text-slate-900 hover:bg-slate-200 transition-colors"
                        aria-label="Decrease quantity"
                    >
                        <Minus size={20} />
                    </button>

                    <span className="px-5 text-xl font-black text-slate-900 min-w-[3.5rem] text-center tabular-nums">
                        {cartItem.quantity}
                    </span>

                    <button
                        onClick={() => increaseQuantity(_id)}
                        className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-900 text-white shadow-lg shadow-slate-900/10 hover:scale-105 active:scale-95 transition-all"
                        aria-label="Increase quantity"
                    >
                        <Plus size={20} />
                    </button>
                </div>
            )}
        </div>
    );
}