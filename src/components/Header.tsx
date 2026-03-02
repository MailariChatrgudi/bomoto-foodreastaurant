"use client";

import React from 'react';

const Header = ({ searchQuery, setSearchQuery }: { searchQuery: string, setSearchQuery: (val: string) => void }) => {
    return (
        <header className="glass-header w-full px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#ff385c] rounded-lg flex items-center justify-center shadow-lg shadow-[#ff385c]/30">
                    <span className="text-white font-black text-xl">B</span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-white">Bomato</h1>
            </div>

            <div className="relative w-full max-w-xl group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400 group-focus-within:text-[#ff385c] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <input
                    type="text"
                    placeholder="Search for restaurants or cuisines..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 text-white rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#ff385c]/50 focus:border-[#ff385c] transition-all placeholder:text-gray-500"
                />
            </div>

            <div className="flex items-center gap-4">
                <button className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Log in</button>
                <button className="btn-primary text-sm px-6">Sign up</button>
            </div>
        </header>
    );
};

export default Header;
