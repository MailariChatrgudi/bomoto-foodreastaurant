import React from 'react';
import Link from 'next/link';
import { Restaurant } from '../data/restaurants';

const RestaurantCard = ({ restaurant }: { restaurant: Restaurant }) => {
    return (
        <div className="glass-card group hover:scale-[1.02] hover:bg-white/10">
            <div className="relative h-48 w-full overflow-hidden">
                <img
                    src={restaurant.imageUrl}
                    alt={restaurant.name}
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1.5 border border-white/10">
                    <svg className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-white text-sm font-bold">{restaurant.rating}</span>
                </div>
                <div className="absolute bottom-3 left-3 bg-[#ff385c] px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                    Best Seller
                </div>
            </div>

            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#ff385c] transition-colors truncate">
                        {restaurant.name}
                    </h3>
                    <span className="text-xs font-semibold text-gray-400 mt-1">{restaurant.priceLevel}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                    {restaurant.cuisines.map((tag) => (
                        <span key={tag} className="badge">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex items-center gap-3 mb-6 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{restaurant.deliveryTime}</span>
                    </div>
                    <span>•</span>
                    <span>Free Delivery</span>
                </div>

                <Link href={`/restaurant/${restaurant.id}`} className="w-full btn-primary flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-[#ff385c]/20">
                    <span>Order Now</span>
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </Link>
            </div>
        </div>
    );
};

export default RestaurantCard;
