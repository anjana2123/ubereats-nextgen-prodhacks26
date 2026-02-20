import { Restaurant } from '@/app/types';
import { Clock, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface Props {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: Props) {
  return (
    <Link href={`/restaurant/${restaurant.id}`} className="group cursor-pointer block">
      <div className="relative aspect-[16/10] rounded-lg overflow-hidden mb-3">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {restaurant.isNew && (
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium bg-white">
            New
          </div>
        )}
      </div>

      <div className="space-y-1">
        <h3 className="font-medium text-base truncate">{restaurant.name}</h3>
        
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Star size={14} fill="currentColor" />
            <span>{restaurant.rating}</span>
          </div>
          <span>({restaurant.reviewCount}+)</span>
          <span>•</span>
          <span>{restaurant.priceRange}</span>
          <span>•</span>
          <span>{restaurant.cuisine}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock size={14} />
          <span>{restaurant.deliveryTime}</span>
          <span>•</span>
          <span>${restaurant.deliveryFee} delivery fee</span>
        </div>
      </div>
    </Link>
  );
}