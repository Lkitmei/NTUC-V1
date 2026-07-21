import React, { useState } from 'react';
import { X, Star, ShoppingBag, ShieldCheck, Truck, RefreshCw, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (quantity: number) => void;
  isFavorited: boolean;
  onToggleFavorite: () => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  isFavorited,
  onToggleFavorite,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const handleAddClick = () => {
    onAddToCart(quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background overlay with blur */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Modal Card */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden relative z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-none animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 p-2 rounded-full bg-surface-gray hover:bg-surface-container-highest text-on-surface-variant transition-colors z-20"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Side: Product Image Display */}
        <div className="md:w-1/2 bg-surface-container-low p-6 flex flex-col justify-center items-center relative border-b md:border-b-0 md:border-r border-surface-variant">
          {product.badge && (
            <span className="absolute top-4 left-4 text-xs font-bold bg-fp-red text-white px-2.5 py-1 rounded-sm shadow-xs">
              {product.badge}
            </span>
          )}
          <img 
            alt={product.name} 
            src={product.imageUrl} 
            className="max-h-[250px] sm:max-h-[320px] object-contain drop-shadow-md"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Right Side: Product Details & Buying Control */}
        <div className="md:w-1/2 p-6 overflow-y-auto flex flex-col">
          <div className="mb-4">
            <span className="text-xs font-bold text-primary uppercase tracking-wider block mb-1">
              {product.brand || 'FairPrice Select'}
            </span>
            <h2 className="text-xl font-bold text-on-surface leading-tight mb-2">
              {product.name}
            </h2>
            
            {/* Metadata (Weight & Subcategory) */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-on-surface-variant mb-3">
              {product.weight && (
                <span className="bg-surface-container px-2.5 py-1 rounded-full font-medium">
                  {product.weight}
                </span>
              )}
              <span className="bg-surface-container px-2.5 py-1 rounded-full font-medium">
                {product.subCategory}
              </span>
            </div>

            {/* Ratings & Reviews Breakdown */}
            {product.rating && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center text-secondary">
                  <Star className="h-4.5 w-4.5 fill-current" />
                  <span className="font-bold ml-1 text-sm">{product.rating.toFixed(1)}</span>
                </div>
                <span className="text-outline text-xs">|</span>
                <span className="text-xs text-on-surface-variant font-medium">
                  {product.reviewsCount} verified user reviews
                </span>
              </div>
            )}
          </div>

          {/* Pricing display */}
          <div className="bg-surface-container-low rounded-xl p-4 mb-4">
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold text-fp-red">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-outline line-through font-medium">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            {product.originalPrice && (
              <p className="text-[11px] text-fp-red font-semibold mt-1">
                You save ${(product.originalPrice - product.price).toFixed(2)} ({( ((product.originalPrice - product.price)/product.originalPrice) * 100 ).toFixed(0)}% OFF)
              </p>
            )}
          </div>

          {/* Description */}
          <div className="mb-6 flex-1">
            <h4 className="text-xs font-bold uppercase text-outline tracking-wider mb-2">Product Information</h4>
            <p className="text-sm text-text-main leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Buying Actions */}
          <div className="mt-auto space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-semibold text-on-surface-variant">Quantity:</span>
              <div className="flex items-center border border-outline-variant rounded-lg overflow-hidden bg-white shadow-xs">
                <button 
                  onClick={handleDecrement}
                  className="px-3 py-2 text-on-surface-variant hover:bg-surface-gray font-bold text-sm transition-colors"
                >
                  -
                </button>
                <span className="px-5 font-bold text-sm text-on-surface min-w-[40px] text-center">
                  {quantity}
                </span>
                <button 
                  onClick={handleIncrement}
                  className="px-3 py-2 text-on-surface-variant hover:bg-surface-gray font-bold text-sm transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Main CTA: Add to Cart */}
            <div className="flex gap-3">
              <button 
                onClick={onToggleFavorite}
                className={`p-3 rounded-xl border ${
                  isFavorited 
                    ? 'bg-fp-red/5 border-fp-red text-fp-red' 
                    : 'border-outline-variant hover:bg-surface-gray text-outline'
                } transition-all`}
                title={isFavorited ? "Remove from favorites" : "Add to favorites"}
              >
                <Heart className={`h-5 w-5 ${isFavorited ? 'fill-current' : ''}`} />
              </button>
              
              <button 
                onClick={handleAddClick}
                className="flex-1 bg-primary text-white rounded-xl py-3 font-bold text-sm hover:bg-primary-container shadow-xs transition-all flex items-center justify-center gap-2 active:scale-98"
              >
                <ShoppingBag className="h-4.5 w-4.5" />
                <span>Add {(quantity > 1 ? `${quantity} items` : 'to Cart')} • ${(product.price * quantity).toFixed(2)}</span>
              </button>
            </div>
          </div>

          {/* Core Guarantees Icons bar */}
          <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-surface-gray text-center text-[10px] text-outline font-medium">
            <div className="flex flex-col items-center">
              <ShieldCheck className="h-4 w-4 text-primary mb-1" />
              <span>100% Genuine</span>
            </div>
            <div className="flex flex-col items-center">
              <Truck className="h-4 w-4 text-primary mb-1" />
              <span>Free AM Delivery</span>
            </div>
            <div className="flex flex-col items-center">
              <RefreshCw className="h-4 w-4 text-primary mb-1" />
              <span>Easy Fresh Returns</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
