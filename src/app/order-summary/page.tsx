"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface OrderItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    isVeg: boolean;
}

interface Order {
    restaurantId: string;
    restaurantName: string;
    items: OrderItem[];
}

export default function OrderSummaryPage() {
    const router = useRouter();
    const [order, setOrder] = useState<Order | null>(null);

    useEffect(() => {
        const raw = localStorage.getItem("bomato_order");
        if (raw) {
            setOrder(JSON.parse(raw));
        }
    }, []);

    if (!order) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-center px-6">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-5">
                    <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">No order found</h2>
                <p className="text-gray-400 mb-6">Head back and add some items!</p>
                <Link href="/" className="btn-primary px-8 py-3">Browse Restaurants</Link>
            </div>
        );
    }

    const grandTotal = order.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const totalItems = order.items.reduce((acc, item) => acc + item.quantity, 0);
    const deliveryFee = 0; // Free delivery
    const taxes = grandTotal * 0.05;

    return (
        <div className="min-h-screen bg-[#0a0a0a] pb-36">
            {/* Header */}
            <header className="glass-header px-6 py-4 flex items-center gap-4">
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                >
                    <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                    <span className="text-sm font-medium">Back</span>
                </button>
                <div className="h-5 w-px bg-white/10" />
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-[#ff385c] rounded-md flex items-center justify-center">
                        <span className="text-white font-black text-sm">B</span>
                    </div>
                    <span className="text-white font-bold text-lg">Bomato</span>
                </div>
            </header>

            <div className="max-w-2xl mx-auto px-6 py-10">
                {/* Page title */}
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold text-white mb-1">Order Summary</h1>
                    <p className="text-gray-400 text-sm">
                        From <span className="text-white font-medium">{order.restaurantName}</span> · {totalItems} item{totalItems !== 1 ? "s" : ""}
                    </p>
                </div>

                {/* Items list */}
                <div className="glass-card overflow-hidden mb-6">
                    <div className="px-5 py-3 border-b border-white/10">
                        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Items</h2>
                    </div>

                    <div className="divide-y divide-white/5">
                        {order.items.map((item) => {
                            const lineTotal = item.price * item.quantity;
                            return (
                                <div key={item.id} className="flex items-center gap-4 px-5 py-4 hover:bg-white/5 transition-colors">
                                    {/* Veg/Non-veg dot */}
                                    <div className={`flex-shrink-0 w-5 h-5 border-2 rounded-sm flex items-center justify-center ${item.isVeg ? "border-green-500" : "border-red-500"}`}>
                                        <div className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? "bg-green-500" : "bg-red-500"}`} />
                                    </div>

                                    {/* Name */}
                                    <div className="flex-1 min-w-0">
                                        <p className="text-white font-medium text-base truncate">{item.name}</p>
                                        <p className="text-gray-400 text-sm mt-0.5">${item.price.toFixed(2)} × {item.quantity}</p>
                                    </div>

                                    {/* Quantity badge */}
                                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-white/10 border border-white/10 text-white text-xs font-bold flex items-center justify-center">
                                        {item.quantity}
                                    </span>

                                    {/* Line total */}
                                    <p className="flex-shrink-0 text-white font-bold text-base w-20 text-right">
                                        ${lineTotal.toFixed(2)}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Price breakdown */}
                <div className="glass-card overflow-hidden">
                    <div className="px-5 py-3 border-b border-white/10">
                        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Bill Details</h2>
                    </div>
                    <div className="px-5 py-4 space-y-3">
                        <div className="flex justify-between text-sm text-gray-300">
                            <span>Item Total</span>
                            <span>${grandTotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-300">
                            <span>Delivery Fee</span>
                            <span className="text-green-400 font-medium">FREE</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-300">
                            <span>Taxes & Charges (5%)</span>
                            <span>${taxes.toFixed(2)}</span>
                        </div>
                        <div className="h-px bg-white/10 my-1" />
                        <div className="flex justify-between text-white font-extrabold text-lg pt-1">
                            <span>Grand Total</span>
                            <span>${(grandTotal + taxes + deliveryFee).toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Delivery note */}
                <p className="text-center text-gray-500 text-xs mt-5">
                    🚚 Free delivery · Estimated time 30–45 min
                </p>
            </div>

            {/* Fixed bottom CTA */}
            <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#111]/80 backdrop-blur-xl border-t border-white/10 px-6 py-5">
                <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
                    <div>
                        <p className="text-gray-400 text-xs">Grand Total</p>
                        <p className="text-white text-xl font-extrabold">${(grandTotal + taxes).toFixed(2)}</p>
                    </div>
                    <button
                        className="btn-primary flex items-center gap-2 px-10 py-3 text-base shadow-lg shadow-[#ff385c]/30 hover:shadow-[#ff385c]/50 flex-shrink-0"
                        onClick={() => router.push("/payment")}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                        </svg>
                        <span>Proceed to Payment</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
