'use client';

import { useState } from 'react';

export default function SearchBar() {
    const [search, setSearch] = useState('');

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-xl p-2 md:p-4">
                <div className="flex flex-col md:flex-row gap-2 md:gap-4">
                    <input
                        type="text"
                        placeholder="Search by city, neighborhood, or ZIP"
                        className="flex-grow p-3 md:p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select className="p-3 md:p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                        <option value="">Any Type</option>
                        <option value="house">House</option>
                        <option value="apartment">Apartment</option>
                        <option value="condo">Condo</option>
                        <option value="villa">Villa</option>
                    </select>

                    <select className="p-3 md:p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                        <option value="">Any Price</option>
                        <option value="100-300">$100K - $300K</option>
                        <option value="300-500">$300K - $500K</option>
                        <option value="500-1000">$500K - $1M</option>
                        <option value="1000+">$1M+</option>
                    </select>

                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold transition-colors duration-300 whitespace-nowrap">
                        Search Properties
                    </button>
                </div>
            </div>
        </div>
    );
}