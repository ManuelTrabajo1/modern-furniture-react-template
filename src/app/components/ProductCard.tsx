import { Heart, Eye, ShoppingCart, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  image: string;
  hasCountdown?: boolean;
}

export function ProductCard({ 
  name, 
  category, 
  price, 
  originalPrice, 
  discount, 
  rating, 
  image,
  hasCountdown = false 
}: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group relative">
      {/* Discount Badge */}
      {discount && (
        <div className="absolute top-4 left-4 z-10 bg-[#F5B301] text-white px-3 py-1 rounded-full text-sm font-bold">
          {discount}% Off
        </div>
      )}

      {/* Action Icons */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[#1F6F3D] hover:text-white transition-colors">
          <Heart className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[#1F6F3D] hover:text-white transition-colors">
          <Eye className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[#1F6F3D] hover:text-white transition-colors">
          <ShoppingCart className="w-5 h-5" />
        </button>
      </div>

      {/* Product Image */}
      <div className="relative overflow-hidden">
        <ImageWithFallback 
          src={image}
          alt={name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Countdown Banner */}
      {hasCountdown && (
        <div className="bg-[#F5B301] text-white px-4 py-2 flex justify-around text-center">
          <div>
            <div className="font-bold">02</div>
            <div className="text-xs">Days</div>
          </div>
          <div>
            <div className="font-bold">14</div>
            <div className="text-xs">Hours</div>
          </div>
          <div>
            <div className="font-bold">32</div>
            <div className="text-xs">Mins</div>
          </div>
          <div>
            <div className="font-bold">45</div>
            <div className="text-xs">Secs</div>
          </div>
        </div>
      )}

      {/* Product Info */}
      <div className="p-6">
        <p className="text-sm text-[#6B7280] mb-1">{category}</p>
        <h3 className="text-lg font-bold text-[#1A1A1A] mb-2 line-clamp-2">{name}</h3>
        
        <div className="flex items-center gap-1 mb-3">
          <Star className="w-4 h-4 fill-[#F5B301] text-[#F5B301]" />
          <span className="text-sm font-bold text-[#1A1A1A]">{rating}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-[#1F6F3D]">${price}</span>
          {originalPrice && (
            <span className="text-sm text-[#6B7280] line-through">${originalPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
}
