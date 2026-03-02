"use client";

import { useState } from "react";
import Header from "@/components/Header";
import RestaurantGrid from "@/components/RestaurantGrid";
import { restaurants } from "@/data/restaurants";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      restaurant.name.toLowerCase().includes(searchLower) ||
      restaurant.cuisines.some((cuisine) => cuisine.toLowerCase().includes(searchLower))
    );
  });

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="max-w-7xl mx-auto py-12 px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-white/5 pb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-white mb-2">
              Popular Restaurants in <span className="text-[#ff385c]">Your Area</span>
            </h2>
            <p className="text-gray-400">Discover the best food and drinks near you.</p>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            <button className="whitespace-nowrap bg-white/10 hover:bg-[#ff385c] text-white px-4 py-2 rounded-full text-sm font-medium transition-all">
              Filter
            </button>
            <button className="whitespace-nowrap bg-white/10 hover:bg-[#ff385c] text-white px-4 py-2 rounded-full text-sm font-medium transition-all">
              Rating 4.0+
            </button>
            <button className="whitespace-nowrap bg-white/10 hover:bg-[#ff385c] text-white px-4 py-2 rounded-full text-sm font-medium transition-all">
              Pure Veg
            </button>
            <button className="whitespace-nowrap bg-white/10 hover:bg-[#ff385c] text-white px-4 py-2 rounded-full text-sm font-medium transition-all">
              Fast Delivery
            </button>
          </div>
        </div>

        <RestaurantGrid restaurants={filteredRestaurants} />
      </div>

      <footer className="py-12 border-t border-white/5 text-center px-6">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-sm">B</span>
          </div>
          <span className="text-xl font-bold text-white">Bomato</span>
        </div>
        <p className="text-gray-500 text-sm italic">
          &copy; 2026 Bomato. All rights reserved. Built with ❤️ for food lovers.
        </p>
      </footer>
    </main>
  );
}
