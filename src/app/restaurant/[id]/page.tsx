"use client";

import { useState } from "react";
import { notFound, useRouter } from "next/navigation";
import Link from "next/link";
import { restaurants, MenuItem } from "@/data/restaurants";
import { use } from "react";

function groupByCategory(menu: MenuItem[]) {
    return menu.reduce<Record<string, MenuItem[]>>((acc, item) => {
        if (!acc[item.category]) acc[item.category] = [];
        acc[item.category].push(item);
        return acc;
    }, {});
}

export default function RestaurantPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const restaurant = restaurants.find((r) => r.id === id);

    const [quantities, setQuantities] = useState<Record<string, number>>({});

    if (!restaurant) return notFound();

    const grouped = groupByCategory(restaurant.menu);

    const updateQty = (itemId: string, delta: number) => {
        setQuantities((prev) => {
            const next = (prev[itemId] ?? 0) + delta;
            if (next <= 0) {
                const copy = { ...prev };
                delete copy[itemId];
                return copy;
            }
            return { ...prev, [itemId]: next };
        });
    };

    const totalItems = Object.values(quantities).reduce((a, b) => a + b, 0);
    const totalPrice = restaurant.menu
        .filter((item) => quantities[item.id])
        .reduce((acc, item) => acc + item.price * (quantities[item.id] ?? 0), 0);

    const handleViewOrder = () => {
        const orderItems = restaurant.menu
            .filter((item) => quantities[item.id] > 0)
            .map((item) => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: quantities[item.id],
                isVeg: item.isVeg,
            }));

        const order = {
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
            items: orderItems,
        };

        localStorage.setItem("bomato_order", JSON.stringify(order));
        router.push("/order-summary");
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] pb-28">
            {/* Sticky top nav */}
            <header className="glass-header px-6 py-4 flex items-center gap-4">
                <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
                    <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                    <span className="text-sm font-medium">Back</span>
                </Link>
                <div className="h-5 w-px bg-white/10" />
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-[#ff385c] rounded-md flex items-center justify-center">
                        <span className="text-white font-black text-sm">B</span>
                    </div>
                    <span className="text-white font-bold text-lg">Bomato</span>
                </div>
            </header>

            {/* Banner */}
            <div className="relative w-full h-72 md:h-96 overflow-hidden">
                <img
                    src={restaurant.imageUrl}
                    alt={restaurant.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 px-6 md:px-12 pb-8">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 drop-shadow-lg">
                        {restaurant.name}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md border border-white/10 rounded-lg px-3 py-1.5">
                            <svg className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span className="text-white font-bold">{restaurant.rating}</span>
                        </div>
                        {restaurant.cuisines.map((c) => (
                            <span key={c} className="badge">{c}</span>
                        ))}
                        <span className="text-gray-300 font-semibold">{restaurant.priceLevel}</span>
                        <div className="flex items-center gap-1.5 text-gray-300">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {restaurant.deliveryTime}
                        </div>
                    </div>
                </div>
            </div>

            {/* Menu */}
            <div className="max-w-4xl mx-auto px-6 md:px-8 py-10 space-y-12">
                <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4">Menu</h2>

                {Object.entries(grouped).map(([category, items]) => (
                    <section key={category}>
                        <h3 className="text-lg font-semibold text-[#ff385c] uppercase tracking-widest mb-5">
                            {category}
                        </h3>
                        <div className="space-y-4">
                            {items.map((item) => {
                                const qty = quantities[item.id] ?? 0;
                                return (
                                    <div
                                        key={item.id}
                                        className="glass-card flex items-center gap-4 p-5 hover:bg-white/10 transition-all"
                                    >
                                        <div className={`flex-shrink-0 w-5 h-5 border-2 rounded-sm flex items-center justify-center ${item.isVeg ? "border-green-500" : "border-red-500"}`}>
                                            <div className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? "bg-green-500" : "bg-red-500"}`} />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <p className="text-white font-semibold text-base">{item.name}</p>
                                            <p className="text-gray-400 text-sm mt-0.5 line-clamp-2">{item.description}</p>
                                            <p className="text-white font-bold text-base mt-2">${item.price.toFixed(2)}</p>
                                        </div>

                                        <div className="flex-shrink-0">
                                            {qty === 0 ? (
                                                <button
                                                    onClick={() => updateQty(item.id, 1)}
                                                    className="btn-primary px-6 py-2 text-sm"
                                                >
                                                    Add
                                                </button>
                                            ) : (
                                                <div className="flex items-center gap-0 rounded-xl border border-[#ff385c] overflow-hidden">
                                                    <button
                                                        onClick={() => updateQty(item.id, -1)}
                                                        className="w-9 h-9 flex items-center justify-center text-[#ff385c] hover:bg-[#ff385c] hover:text-white transition-colors font-bold text-lg"
                                                    >
                                                        −
                                                    </button>
                                                    <span className="w-9 text-center text-white font-bold text-sm select-none">
                                                        {qty}
                                                    </span>
                                                    <button
                                                        onClick={() => updateQty(item.id, 1)}
                                                        className="w-9 h-9 flex items-center justify-center text-[#ff385c] hover:bg-[#ff385c] hover:text-white transition-colors font-bold text-lg"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                ))}
            </div>

            <footer className="py-10 border-t border-white/5 text-center text-gray-500 text-sm">
                &copy; 2026 Bomato. Built with ❤️ for food lovers.
            </footer>

            {/* Fixed "View Order" bar – only appears when totalItems > 0 */}
            <div
                className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${totalItems > 0 ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 pointer-events-none"
                    }`}
            >
                <div className="bg-[#111]/80 backdrop-blur-xl border-t border-white/10 px-6 py-4">
                    <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
                        <div>
                            <p className="text-white font-semibold text-base">
                                {totalItems} item{totalItems !== 1 ? "s" : ""} added
                            </p>
                            <p className="text-gray-400 text-sm">Total: <span className="text-white font-bold">${totalPrice.toFixed(2)}</span></p>
                        </div>
                        <button
                            onClick={handleViewOrder}
                            className="btn-primary flex items-center gap-2 px-8 py-3 text-base shadow-lg shadow-[#ff385c]/30 hover:shadow-[#ff385c]/50"
                        >
                            <span>View Order</span>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
