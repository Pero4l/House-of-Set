'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import { GridSkeleton } from '@/components/SkeletonLoader';
import { Search, SlidersHorizontal, CheckCircle, ShieldCheck } from 'lucide-react';

const FALLBACK_PROPERTIES = [
  {
    id: 'rayfield-mansion',
    title: 'Luxurious 5-Bedroom Mansion with Pool',
    description: 'Set in the elite Rayfield residential area in Jos, this breathtaking architectural marvel offers unparalleled luxury living.',
    category: 'House',
    status: 'Available',
    price: 185000000.00,
    period: 'Outright',
    location: 'Rayfield, Jos',
    address: 'Plot 42, Rayfield Pipeline Road, Jos South, Plateau State',
    images: ['https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80'],
    features: ['Swimming Pool', 'Smart Automation', 'Solar System', '24/7 Security'],
    verified: true
  },
  {
    id: 'bukuru-shortlet',
    title: 'Gold Premium 3-Bedroom Shortlet Apartment',
    description: 'Indulge in a 5-star lodging experience at our Gold Shortlet in Bukuru, Jos. Fully furnished with high-end luxury interiors.',
    category: 'Shortlet',
    status: 'Available',
    price: 75000.00,
    period: 'Daily',
    location: 'Bukuru, Jos',
    address: '14 Set Close, off Rayfield-Bukuru Road, Jos, Plateau State',
    images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'],
    features: ['24/7 Power', 'Unlimited WiFi', 'DSTV Explora', 'Private Chef Optional'],
    verified: true
  },
  {
    id: 'lamingo-farmland',
    title: '15-Hectare Fertile Farmland for Lease',
    description: 'Prime agricultural land situated in the highly fertile Lamingo valley, Jos East. Perfect for large-scale potato cultivation.',
    category: 'Farmland',
    status: 'Available',
    price: 1500000.00,
    period: 'Yearly',
    location: 'Lamingo, Jos',
    address: 'Lamingo Agricultural Zone, near Lamingo Dam, Jos East, Plateau State',
    images: ['https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80'],
    features: ['River Boundary', 'Fertile Soil', 'Storage Barn', 'Road Accessible'],
    verified: true
  },
  {
    id: 'anglo-jos-land',
    title: 'Commercial Plot of Land on Rayfield Road',
    description: 'Rare opportunity to acquire a prime commercial property on the highly trafficked main Rayfield road, Anglo-Jos.',
    category: 'Land',
    status: 'Available',
    price: 55000000.00,
    period: 'Outright',
    location: 'Anglo-Jos, Jos',
    address: 'Plot 108, Rayfield Road, Anglo-Jos, Jos North, Plateau State',
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'],
    features: ['Main Road Access', 'Certificate of Occupancy', 'Dry Flat Ground', 'Electricity Grid Connection'],
    verified: true
  },
  {
    id: 'tudun-wada-apartment',
    title: 'Executive 3-Bedroom Serviced Apartment',
    description: 'Immaculately constructed serviced apartment located in a serene, quiet residential enclave in Tudun Wada, Jos.',
    category: 'Apartment',
    status: 'Available',
    price: 1800000.00,
    period: 'Yearly',
    location: 'Tudun Wada, Jos',
    address: 'Block B, Liberty Court, Tudun Wada, Jos North, Plateau State',
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'],
    features: ['24/7 Security Guard', 'Dedicated Inverter', 'Serviced Packing', 'Fitted Kitchen'],
    verified: true
  },
  {
    id: 'lamingo-villa',
    title: 'Hillside Luxury Vacation Stay Villa',
    description: 'Overlooking the majestic rocky hills of Lamingo, this stunning vacation villa blends contemporary architecture with the landscape.',
    category: 'Vacation',
    status: 'Available',
    price: 130000000.00,
    period: 'Outright',
    location: 'Lamingo, Jos',
    address: 'Hillview Estate, adjacent Lamingo Golf Course, Jos, Plateau State',
    images: ['https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80'],
    features: ['Hilltop Views', 'Infinite Terrace', 'Stone Fireplace', 'Guest Chalets'],
    verified: true
  }
];

export default function ExploreProperties() {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [location, setLocation] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  useEffect(() => {
    fetchProperties();
  }, [category, verifiedOnly]); // Auto trigger on quick tabs

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category) params.append('category', category);
      if (location) params.append('location', location);
      if (minPrice) params.append('minPrice', minPrice);
      if (maxPrice) params.append('maxPrice', maxPrice);
      if (verifiedOnly) params.append('verified', 'true');

      const res = await fetch(`http://localhost:5000/api/properties?${params.toString()}`);
      const data = await res.json();
      
      if (data.success && data.properties.length > 0) {
        setProperties(data.properties);
      } else {
        applyClientFilters();
      }
    } catch (err) {
      console.warn('Backend API connection offline, utilizing client-side seed filters.');
      applyClientFilters();
    } finally {
      setLoading(false);
    }
  };

  const applyClientFilters = () => {
    let filtered = [...FALLBACK_PROPERTIES];

    if (search) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(search.toLowerCase()) || 
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.location.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      filtered = filtered.filter(p => p.category === category);
    }

    if (location) {
      filtered = filtered.filter(p => p.location.toLowerCase().includes(location.toLowerCase()));
    }

    if (minPrice) {
      filtered = filtered.filter(p => p.price >= parseFloat(minPrice));
    }

    if (maxPrice) {
      filtered = filtered.filter(p => p.price <= parseFloat(maxPrice));
    }

    if (verifiedOnly) {
      filtered = filtered.filter(p => p.verified === true);
    }

    setProperties(filtered);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProperties();
  };

  const clearFilters = () => {
    setSearch('');
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    setLocation('');
    setVerifiedOnly(false);
    setProperties(FALLBACK_PROPERTIES);
  };

  const categories = [
    { name: 'All', value: '' },
    { name: 'Apartment', value: 'Apartment' },
    { name: 'Shortlet', value: 'Shortlet' },
    { name: 'Vacation Stay', value: 'Vacation' },
    { name: 'Farmlands', value: 'Farmland' },
    { name: 'Lands', value: 'Land' },
    { name: 'Houses', value: 'House' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-obsidian-900 border-b border-gold-500/5 py-12 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-white tracking-tight">
            Explore Audited Portfolios
          </h1>
          <p className="text-gray-500 text-sm font-light leading-relaxed max-w-xl mx-auto">
            Browse through fully vetted real estate assets initially centered around Jos South, Lamingo, rayfield and Bukuru. Secure administrative escrow guaranteed on every contract.
          </p>
        </div>
      </section>

      {/* Search and Filters Hub */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="glass-panel rounded-2xl p-6 shadow-xl space-y-6">
          
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search Input */}
            <div className="relative flex items-center col-span-1 md:col-span-2">
              <Search className="absolute left-3.5 h-4 w-4 text-gold-500/80" />
              <input
                type="text"
                placeholder="Search key words or Plateau State districts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-obsidian-950 border border-gray-800 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors"
              />
            </div>

            {/* Location selector */}
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="District (e.g. Rayfield, Bukuru)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-obsidian-950 border border-gray-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors"
              />
            </div>

            {/* Submit search */}
            <button
              type="submit"
              className="gold-gradient-bg text-obsidian-950 font-bold uppercase tracking-wider text-xs py-3.5 rounded-lg shadow shadow-gold-500/10 hover:shadow-gold-500/30 hover:scale-[1.02] transition-all"
            >
              Apply Filter
            </button>
          </form>

          {/* Advanced Sliders & Options drawer */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-900">
            <div className="flex flex-wrap items-center gap-4">
              
              {/* Min Price */}
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500 uppercase font-semibold">Min ₦</span>
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="bg-obsidian-950 border border-gray-800 rounded px-2.5 py-1.5 text-xs w-28 focus:outline-none focus:border-gold-500"
                />
              </div>

              {/* Max Price */}
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500 uppercase font-semibold">Max ₦</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="bg-obsidian-950 border border-gray-800 rounded px-2.5 py-1.5 text-xs w-36 focus:outline-none focus:border-gold-500"
                />
              </div>

              {/* Verified toggler */}
              <button
                type="button"
                onClick={() => setVerifiedOnly(!verifiedOnly)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded text-xs font-semibold border transition-all ${
                  verifiedOnly 
                    ? 'border-gold-500 bg-gold-500/5 text-gold-500' 
                    : 'border-gray-800 text-gray-400 hover:text-gold-500 hover:border-gold-500/30'
                }`}
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Verified Set Only</span>
              </button>

            </div>

            {/* Clear Filters */}
            <button
              onClick={clearFilters}
              className="text-xs font-semibold uppercase tracking-wider text-gray-500 hover:text-red-400 transition-colors"
            >
              Reset Filters
            </button>
          </div>

          {/* Categories Tab pills */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-900">
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => setCategory(cat.value)}
                className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all border ${
                  category === cat.value
                    ? 'gold-gradient-bg text-obsidian-950 border-gold-500 shadow-md shadow-gold-500/10'
                    : 'bg-obsidian-950 text-gray-400 border-gray-800 hover:text-gold-500 hover:border-gold-500/30'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Grid Content section */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-24">
        {loading ? (
          <GridSkeleton count={6} />
        ) : properties.length === 0 ? (
          <div className="text-center py-20 glass-panel rounded-2xl border-dashed border-gray-800 space-y-4">
            <SlidersHorizontal className="h-12 w-12 text-gold-500/40 mx-auto" />
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">No Properties Matched</h3>
            <p className="text-gray-500 text-xs max-w-xs mx-auto">
              We couldn\'t find any properties matching your current filter set. Try adjusting your price ranges or category tabs.
            </p>
            <button
              onClick={clearFilters}
              className="gold-gradient-bg text-obsidian-950 font-bold uppercase tracking-wider text-xs px-6 py-2.5 rounded shadow shadow-gold-500/10 hover:shadow-gold-500/20"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
