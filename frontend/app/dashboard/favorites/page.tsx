'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import PropertyCard from '@/components/PropertyCard';
import { Heart, ShieldQuestion } from 'lucide-react';

const FALLBACK_FAVORITES = [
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
  }
];

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('http://localhost:5000/api/favorites', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (res.ok && data.length > 0) {
        setFavorites(data.map((fav: any) => fav.property));
      } else {
        setFavorites(FALLBACK_FAVORITES);
      }
    } catch (err) {
      console.warn('Backend API connection offline, utilizing favorite card seed fallbacks.');
      setFavorites(FALLBACK_FAVORITES);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Title brief */}
      <div className="space-y-1">
        <h1 className="text-2xl font-serif font-extrabold text-white uppercase tracking-wider">Saved Favorites</h1>
        <p className="text-xs text-gray-500 font-light">
          Manage your saved property audits and luxury investment targets.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-pulse">
          {Array.from({ length: 2 }).map((_, idx) => (
            <div key={idx} className="glass-panel h-80 rounded-xl shimmer"></div>
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <div className="text-center py-16 glass-panel rounded-2xl border-dashed border-gray-800 space-y-4">
          <Heart className="h-10 w-10 text-gold-500/40 mx-auto" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">No Saved Listings</h3>
          <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
            Click the heart icon on any listing page or cards to save them to your personal dashboard catalog.
          </p>
          <Link
            href="/properties"
            className="inline-block gold-gradient-bg text-obsidian-950 font-bold uppercase tracking-wider text-xs px-6 py-2.5 rounded shadow shadow-gold-500/10 hover:shadow-gold-500/20"
          >
            Find Properties
          </Link>
        </div>
      ) : (
        /* Saved List Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {favorites.map((property) => (
            <PropertyCard key={property.id} property={property} isSavedInitial={true} />
          ))}
        </div>
      )}

    </div>
  );
}
