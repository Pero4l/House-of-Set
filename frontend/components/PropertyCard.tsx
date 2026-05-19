'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Heart, ShieldCheck, HelpCircle } from 'lucide-react';

interface PropertyCardProps {
  property: {
    id: string;
    title: string;
    description: string;
    category: string;
    status: string;
    price: number;
    period: string;
    location: string;
    address: string;
    images: string[];
    features: string[];
    verified: boolean;
  };
  isSavedInitial?: boolean;
}

export default function PropertyCard({ property, isSavedInitial = false }: PropertyCardProps) {
  const router = useRouter();
  const [isSaved, setIsSaved] = useState(isSavedInitial);
  const [loading, setLoading] = useState(false);

  // Format currency to NGN
  const formattedPrice = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(property.price);

  const toggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in to save properties to your favorites.');
      return;
    }

    setLoading(true);
    try {
      // In local offline fallback, we just mock the successful toggle
      setIsSaved(!isSaved);
      
      // Attempt backend call
      const res = await fetch(`http://localhost:5000/api/favorites/${property.id}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      // Accept silent toggle success
    } catch (err) {
      console.warn('Network call failed, favorite updated locally.');
    } finally {
      setLoading(false);
    }
  };

  const displayImage = property.images && property.images.length > 0 
    ? property.images[0] 
    : 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80';

  return (
    <div 
      onClick={() => router.push(`/properties/${property.id}`)}
      className="block glass-panel glass-panel-hover rounded-xl overflow-hidden group shadow-lg cursor-pointer"
    >
      <div className="relative h-64 w-full overflow-hidden bg-obsidian-900">
        
        {/* Cover Image */}
        <img
          src={displayImage}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Backdrop glass overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

        {/* Verification Status Badge */}
        {property.verified && (
          <div className="absolute top-4 left-4 bg-obsidian-950/80 backdrop-blur-md border border-gold-500/30 text-gold-500 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center space-x-1 shadow">
            <ShieldCheck className="h-3.5 w-3.5 fill-gold-500/10" />
            <span>Verified Set</span>
          </div>
        )}

        {/* Category Tag */}
        <div className="absolute bottom-4 left-4 bg-gold-500 text-obsidian-950 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded">
          {property.category}
        </div>

        {/* Bookmark Favorite Trigger */}
        <button
          onClick={toggleFavorite}
          disabled={loading}
          className={`absolute top-4 right-4 h-9 w-9 rounded-full bg-obsidian-950/80 backdrop-blur-md  flex items-center justify-center transition-all duration-300 ${
            isSaved 
              ? ' text-gold-500' 
              : ' text-gray-400 hover:text-gold-500 hover:border-gold-500/30'
          }`}
          aria-label="Save property"
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-gold-500' : ''}`} />
        </button>
      </div>

      {/* Content details */}
      <div className="p-6 space-y-4">
        
        {/* Title & Price */}
        <div className="space-y-1">
          <h3 className="text-lg font-bold tracking-tight text-foreground line-clamp-1 group-hover:text-gold-500 transition-colors duration-300">
            {property.title}
          </h3>
          <div className="flex items-baseline space-x-1">
            <span className="text-xl font-extrabold tracking-tight text-gold-500">
              {formattedPrice}
            </span>
            {property.period !== 'Outright' && (
              <span className="text-xs text-gray-500">
                / {property.period.toLowerCase()}
              </span>
            )}
          </div>
        </div>

        {/* Location Map Pin */}
        <div className="flex items-center space-x-1.5 text-xs text-gray-400">
          <MapPin className="h-3.5 w-3.5 text-gold-500/70" />
          <span className="line-clamp-1">{property.location}</span>
        </div>

        {/* Features Shimmer */}
        {property.features && property.features.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-obsidian-700">
            {property.features.slice(0, 3).map((feat, idx) => (
              <span 
                key={idx}
                className="text-[10px] font-medium px-2 py-0.5 rounded bg-obsidian-800  text-gray-400"
              >
                {feat}
              </span>
            ))}
            {property.features.length > 3 && (
              <span className="text-[9px] font-bold text-gold-500/80 self-center">
                +{property.features.length - 3} more
              </span>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
