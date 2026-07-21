import React from 'react';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  isFavorited: boolean;
  onToggleFavorite: (e: React.MouseEvent) => void;
  onAddToCart: (e: React.MouseEvent) => void;
  onClick: () => void;
}

export default function ProductCard({
  product,
  isFavorited,
  onToggleFavorite,
  onAddToCart,
  onClick,
}: ProductCardProps) {
  // Determine badge colors
  const getBadgeClass = (type?: string) => {
    switch (type) {
      case 'red':
        return 'bg-fp-red text-white';
      case 'blue':
        return 'bg-primary text-white';
      case 'orange':
        return 'bg-secondary text-white';
      default:
        return 'bg-outline text-white';
    }
  };

  const isFlashDeal = product.category === 'Flash Deals';
  const isRecommended = product.category === 'Recommended for you';
  const isHot = product.category === "What's hot now";

  return (
    <div 
      onClick={onClick}
      className="product-card flex flex-col bg-white border border-surface-gray rounded-lg p-3 relative cursor-pointer hover:shadow-lg transition-all h-full"
    >
      {/* Promo Badge */}
      {product.badge && (
        <span className={`absolute top-2.5 left-2.5 text-[10px] font-bold px-2 py-1 rounded-sm z-10 shadow-xs ${getBadgeClass(product.badgeType)}`}>
          {product.badge}
        </span>
      )}

      {/* Favorite Button */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(e);
        }}
        className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/80 backdrop-blur-xs text-on-surface-variant hover:text-fp-red hover:bg-white shadow-xs transition-all z-10"
        title={isFavorited ? "Remove from Favorites" : "Add to Favorites"}
      >
        <Heart 
          className={`h-4.5 w-4.5 transition-colors ${
            isFavorited ? 'fill-fp-red text-fp-red' : 'text-outline hover:text-fp-red'
          }`} 
        />
      </button>

      {/* Product Image */}
      <div className="aspect-square w-full flex items-center justify-center mb-3 bg-surface-bright/50 rounded-md overflow-hidden p-2">
        <img 
          alt={product.name} 
          src={product.imageUrl} 
          className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Content Container */}
      <div className="flex flex-col flex-1">
        {/* Pricing Layout */}
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-fp-red font-bold text-lg">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-outline line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-sm text-text-main font-semibold line-clamp-2 mb-2 h-10 leading-tight">
          {product.name}
        </h3>

        {/* Rating and Call to Actions */}
        <div className="mt-auto flex flex-col">
          {/* Reviews Rating */}
          {product.rating ? (
            <div className="flex items-center gap-1 text-[11px] font-medium text-on-surface-variant mb-3">
              <Star className="h-3 w-3 fill-secondary text-secondary" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-outline">({product.reviewsCount})</span>
            </div>
          ) : (
            <div className="h-4 mb-3" /> /* Spacer to align buttons */
          )}

          {/* Context-Specific Action Buttons */}
          {isFlashDeal && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(e);
              }}
              className="w-full py-2 bg-white border border-primary text-primary font-bold text-xs rounded-lg hover:bg-primary/5 transition-colors flex items-center justify-center gap-1 focus:outline-none active:scale-95"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          )}

          {isRecommended && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(e);
              }}
              className="w-full py-2 bg-primary text-white font-bold text-xs rounded-lg hover:bg-primary-container transition-colors flex items-center justify-center gap-1 focus:outline-none active:scale-95"
            >
              <span>Add to Cart</span>
            </button>
          )}

          {isHot && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(e);
              }}
              className="w-full py-2 bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1 focus:outline-none active:scale-95"
            >
              <span>Quick Add</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
