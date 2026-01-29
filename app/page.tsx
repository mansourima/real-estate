'use client';

import { useState, useEffect } from 'react';

export default function RealEstateWebsite() {
  const [properties, setProperties] = useState([
    { id: 1, title: 'Modern Villa', price: '$520,000', location: 'New York', bedrooms: '4', bathrooms: '3', image: '🏠', status: 'for_sale' },
    { id: 2, title: 'City Apartment', price: '$275,000', location: 'Chicago', bedrooms: '2', bathrooms: '2', image: '🏢', status: 'for_sale' },
    { id: 3, title: 'Beach House', price: '$780,000', location: 'Miami', bedrooms: '3', bathrooms: '3', image: '🌊', status: 'for_sale' },
  ]);

  const [property, setProperty] = useState({
    title: '', price: '', type: '', location: '', bedrooms: '', bathrooms: ''
  });

  const [message, setMessage] = useState('');

  // Save to localStorage
  useEffect(() => {
    const saved = localStorage.getItem('properties');
    if (saved) {
      setProperties(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('properties', JSON.stringify(properties));
  }, [properties]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newProperty = {
      id: Date.now(),
      title: property.title,
      price: `$${parseInt(property.price || '0').toLocaleString()}`,
      location: property.location,
      bedrooms: property.bedrooms || 'Not specified',
      bathrooms: property.bathrooms || 'Not specified',
      image: '🏡',
      status: 'for_sale'
    };

    setProperties([newProperty, ...properties]);
    setMessage(`✅ "${property.title}" listed successfully!`);

    setProperty({ title: '', price: '', type: '', location: '', bedrooms: '', bathrooms: '' });
    setTimeout(() => setMessage(''), 3000);
  };

  const handleBuy = (id: number) => {
    setProperties(properties.map(p =>
      p.id === id ? { ...p, status: 'sold' } : p
    ));
    setMessage('🏠 Property purchased successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">🏠 Real Estate</h1>
          <div className="text-right">
            <div className="text-xl font-bold">{properties.length}</div>
            <div className="text-sm text-gray-600">Properties</div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Properties */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {properties.map((prop) => (
            <div key={prop.id} className="bg-white rounded-xl shadow p-6">
              <div className="text-5xl text-center mb-4">{prop.image}</div>
              <h3 className="text-xl font-bold">{prop.title}</h3>
              <p className="text-gray-600">📍 {prop.location}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-2xl font-bold text-blue-600">{prop.price}</span>
                <span className={`px-3 py-1 rounded-full text-sm ${prop.status === 'for_sale' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {prop.status === 'for_sale' ? 'FOR SALE' : 'SOLD'}
                </span>
              </div>
              <button
                onClick={() => handleBuy(prop.id)}
                disabled={prop.status === 'sold'}
                className={`w-full mt-4 py-3 rounded-lg font-bold ${prop.status === 'for_sale' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
              >
                {prop.status === 'for_sale' ? 'BUY NOW' : 'SOLD OUT'}
              </button>
            </div>
          ))}
        </div>

        {/* Add Property Form */}
        <div className="bg-white rounded-xl shadow p-8">
          <h2 className="text-2xl font-bold mb-6">List Your Property</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Title" value={property.title} onChange={(e) => setProperty({ ...property, title: e.target.value })} className="p-3 border rounded" required />
            <input type="number" placeholder="Price ($)" value={property.price} onChange={(e) => setProperty({ ...property, price: e.target.value })} className="p-3 border rounded" required />
            <input type="text" placeholder="Location" value={property.location} onChange={(e) => setProperty({ ...property, location: e.target.value })} className="p-3 border rounded" required />
            <select value={property.type} onChange={(e) => setProperty({ ...property, type: e.target.value })} className="p-3 border rounded">
              <option value="">Property Type</option>
              <option value="house">House</option>
              <option value="apartment">Apartment</option>
            </select>
            <input type="text" placeholder="Bedrooms" value={property.bedrooms} onChange={(e) => setProperty({ ...property, bedrooms: e.target.value })} className="p-3 border rounded" />
            <input type="text" placeholder="Bathrooms" value={property.bathrooms} onChange={(e) => setProperty({ ...property, bathrooms: e.target.value })} className="p-3 border rounded" />
            <button type="submit" className="md:col-span-2 bg-green-600 hover:bg-green-700 text-white p-4 rounded-lg font-bold text-xl">
              🏠 LIST PROPERTY
            </button>
          </form>
          {message && <div className="mt-4 p-3 bg-green-100 text-green-800 rounded-lg">{message}</div>}
        </div>
      </div>

      <footer className="bg-gray-800 text-white text-center p-6 mt-12">
        <p>© 2024 Real Estate Website</p>
      </footer>
    </div>
  );
}