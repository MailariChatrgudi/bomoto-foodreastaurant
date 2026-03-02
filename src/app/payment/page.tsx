"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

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

export default function PaymentPage() {
    const router = useRouter();
    const [order, setOrder] = useState<Order | null>(null);
    const [fullName, setFullName] = useState("");
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const raw = localStorage.getItem("bomato_order");
        if (raw) setOrder(JSON.parse(raw));
    }, []);

    if (!order) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-center px-6">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-5">
                    <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">No order to pay for</h2>
                <p className="text-gray-400 mb-6">Go back and add some items first!</p>
                <Link href="/" className="btn-primary px-8 py-3">Browse Restaurants</Link>
            </div>
        );
    }

    const itemTotal = order.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const taxes = itemTotal * 0.05;
    const grandTotal = itemTotal + taxes;
    const totalItems = order.items.reduce((acc, item) => acc + item.quantity, 0);

    const handlePlaceOrder = () => {
        if (!fullName.trim()) return;
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-center px-6">
                <div className="w-24 h-24 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center mb-6 animate-pulse">
                    <svg className="w-12 h-12 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="text-3xl font-extrabold text-white mb-2">Order Placed!</h2>
                <p className="text-gray-400 mb-1">
                    Thank you, <span className="text-white font-semibold">{fullName}</span>!
                </p>
                <p className="text-gray-500 text-sm mb-8">Your order from <span className="text-white">{order.restaurantName}</span> is being prepared.</p>
                <Link href="/" className="btn-primary px-10 py-3 text-base">Back to Home</Link>
            </div>
        );
    }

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

            <div className="max-w-2xl mx-auto px-6 py-10 space-y-8">
                {/* Page Title */}
                <div>
                    <h1 className="text-3xl font-extrabold text-white mb-1">Payment Details</h1>
                    <p className="text-gray-400 text-sm">Review your order and enter your delivery info</p>
                </div>

                {/* ── 1. Order Summary ── */}
                <section>
                    <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                        Order Summary
                    </h2>
                    <div className="glass-card overflow-hidden">
                        <div className="px-5 py-3 bg-white/3 border-b border-white/10 flex justify-between items-center">
                            <span className="text-sm text-gray-300 font-medium">{order.restaurantName}</span>
                            <span className="text-xs text-gray-500">{totalItems} item{totalItems !== 1 ? "s" : ""}</span>
                        </div>
                        <div className="divide-y divide-white/5">
                            {order.items.map((item) => (
                                <div key={item.id} className="flex items-center gap-4 px-5 py-4">
                                    {/* Veg / non-veg dot */}
                                    <div className={`flex-shrink-0 w-5 h-5 border-2 rounded-sm flex items-center justify-center ${item.isVeg ? "border-green-500" : "border-red-500"}`}>
                                        <div className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? "bg-green-500" : "bg-red-500"}`} />
                                    </div>
                                    {/* Name */}
                                    <p className="flex-1 text-white font-medium text-sm truncate">{item.name}</p>
                                    {/* Quantity */}
                                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-white/10 border border-white/10 text-white text-xs font-bold flex items-center justify-center">
                                        {item.quantity}
                                    </span>
                                    {/* Line total */}
                                    <p className="flex-shrink-0 text-white font-semibold text-sm w-16 text-right">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </p>
                                </div>
                            ))}
                        </div>
                        {/* Totals */}
                        <div className="px-5 py-4 border-t border-white/10 space-y-2 bg-white/3">
                            <div className="flex justify-between text-sm text-gray-400">
                                <span>Item Total</span>
                                <span>${itemTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-400">
                                <span>Delivery Fee</span>
                                <span className="text-green-400 font-medium">FREE</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-400">
                                <span>Taxes (5%)</span>
                                <span>${taxes.toFixed(2)}</span>
                            </div>
                            <div className="h-px bg-white/10" />
                            <div className="flex justify-between text-white font-extrabold text-lg">
                                <span>Total Payable</span>
                                <span>${grandTotal.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 2. Delivery Address ── */}
                <section>
                    <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                        Delivery Address
                    </h2>
                    <div className="glass-card p-5 space-y-4">
                        {/* Full Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1.5" htmlFor="fullName">
                                Full Name <span className="text-[#ff385c]">*</span>
                            </label>
                            <input
                                id="fullName"
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="e.g. Rahul Sharma"
                                className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#ff385c]/50 focus:border-[#ff385c] transition-all placeholder:text-gray-600"
                            />
                        </div>
                    </div>
                </section>
            </div>

            {/* Fixed Place Order bar */}
            <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#111]/80 backdrop-blur-xl border-t border-white/10 px-6 py-5">
                <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
                    <div>
                        <p className="text-gray-400 text-xs">Total Payable</p>
                        <p className="text-white text-xl font-extrabold">${grandTotal.toFixed(2)}</p>
                    </div>
                    <button
                        onClick={handlePlaceOrder}
                        disabled={!fullName.trim()}
                        className={`flex items-center gap-2 px-10 py-3 text-base font-semibold rounded-xl transition-all flex-shrink-0 ${fullName.trim()
                                ? "bg-[#ff385c] hover:bg-[#e31c5f] text-white shadow-lg shadow-[#ff385c]/30 hover:shadow-[#ff385c]/50"
                                : "bg-white/10 text-gray-500 cursor-not-allowed"
                            }`}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>Place Order</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
