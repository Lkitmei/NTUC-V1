import React, { useState } from 'react';
import { X, Trash2, Tag, ArrowRight, Truck, Info, Percent } from 'lucide-react';
import { CartItem, PromoCode } from '../types';
import { PROMO_CODES } from '../data';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onCheckout: () => void;
  appliedPromo: PromoCode | null;
  onApplyPromo: (promo: PromoCode | null) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout,
  appliedPromo,
  onApplyPromo,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  if (!isOpen) return null;

  // Pricing calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  // Calculate delivery fee
  const FREE_DELIVERY_THRESHOLD = 40;
  const standardDeliveryFee = 5.99;
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : standardDeliveryFee;

  // Calculate discount
  let discount = 0;
  if (appliedPromo) {
    if (appliedPromo.minSpend && subtotal < appliedPromo.minSpend) {
      // Auto void if subtotal drops below minSpend
      onApplyPromo(null);
    } else {
      if (appliedPromo.discountType === 'percentage') {
        discount = subtotal * (appliedPromo.value / 100);
      } else {
        discount = appliedPromo.value;
      }
    }
  }

  const grandTotal = Math.max(0, subtotal + deliveryFee - discount);

  const handleApplyPromoCode = (code: string) => {
    setPromoError('');
    setPromoSuccess('');
    
    const foundPromo = PROMO_CODES.find(p => p.code.toUpperCase() === code.trim().toUpperCase());
    
    if (!foundPromo) {
      setPromoError('Invalid promo code');
      return;
    }

    if (foundPromo.minSpend && subtotal < foundPromo.minSpend) {
      setPromoError(`Min spend of $${foundPromo.minSpend} required for this code`);
      return;
    }

    onApplyPromo(foundPromo);
    setPromoSuccess(`Successfully applied: ${foundPromo.description}`);
    setPromoInput('');
  };

  const handleRemovePromo = () => {
    onApplyPromo(null);
    setPromoSuccess('');
    setPromoError('');
  };

  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const deliveryProgress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        {/* Sliding panel content */}
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-250">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-surface-gray flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-on-surface">Your Grocery Cart</h2>
              <span className="text-xs bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-bold">
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)} items
              </span>
            </div>
            <button 
              onClick={onClose}
              className="p-1 rounded-md hover:bg-surface-gray text-on-surface-variant transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Cart item content list */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-12 flex flex-col items-center justify-center h-full">
                <img 
                  src="https://lh3.googleusercontent.com/aida/AP1WRLugE-gf0LRFfcyOzca9YBDdH4TYl0ySeqxdREjGT6WOOfnuh5W1m_bSTvDbRTEkOZb-BGxEDJ8WC3zyFlbU-HgZwLeAaPwp3QxL8pRTMMaQxBy4H3vuEPd81p1-kt3jP1Y_YUl9TrUxk6kj5SaAcRf2CWiOr7ZRaeYXXy7C_REt50c5VpCHxjHSCAhqhglOlMws5re-jdpI-63gzBR3RDRhI-KhA2eoj3YnOkeP5jJbkkOg0bi2ycjH8rc" 
                  alt="Empty Cart" 
                  className="h-20 w-20 opacity-30 grayscale mb-4"
                  referrerPolicy="no-referrer"
                />
                <h3 className="text-sm font-bold text-on-surface mb-1">Your cart is empty</h3>
                <p className="text-xs text-outline max-w-xs mb-6">
                  Add fresh ingredients and groceries from our collections to start shopping!
                </p>
                <button 
                  onClick={onClose}
                  className="px-5 py-2.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-container transition-all"
                >
                  Start Browsing
                </button>
              </div>
            ) : (
              <>
                {/* Free Delivery Bar Progress */}
                <div className="bg-surface-container-low rounded-xl p-4 border border-surface-variant/40">
                  <div className="flex items-center gap-2 mb-2 text-xs">
                    <Truck className={`h-4 w-4 ${deliveryFee === 0 ? 'text-green-600' : 'text-primary'}`} />
                    {deliveryFee === 0 ? (
                      <span className="font-bold text-green-600">🎉 Congratulations! You qualify for FREE Delivery!</span>
                    ) : (
                      <span>Add <strong className="text-fp-red font-bold">${remainingForFreeDelivery.toFixed(2)}</strong> more for <strong>FREE Delivery</strong></span>
                    )}
                  </div>
                  {deliveryFee > 0 && (
                    <div className="w-full bg-surface-gray rounded-full h-1.5 overflow-hidden">
                      <div 
                        className="bg-primary h-full transition-all duration-300" 
                        style={{ width: `${deliveryProgress}%` }}
                      />
                    </div>
                  )}
                </div>

                {/* Items loop */}
                <div className="divide-y divide-surface-gray">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="py-4 flex gap-3 first:pt-0 last:pb-0">
                      <img 
                        alt={item.product.name} 
                        src={item.product.imageUrl} 
                        className="h-16 w-16 object-contain bg-surface-bright p-1 rounded-md border border-surface-gray"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-on-surface line-clamp-2 leading-snug">
                          {item.product.name}
                        </h4>
                        <p className="text-[11px] text-outline mt-0.5">{item.product.weight || '1 pack'}</p>
                        
                        <div className="flex items-center justify-between mt-2.5">
                          <span className="text-xs font-bold text-fp-red">
                            ${(item.product.price * item.quantity).toFixed(2)}
                            <span className="text-[10px] text-outline font-medium ml-1">(${item.product.price.toFixed(2)} ea)</span>
                          </span>

                          <div className="flex items-center border border-outline-variant rounded bg-white shadow-3xs">
                            <button 
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                              className="px-2 py-0.5 text-on-surface-variant hover:bg-surface-gray text-xs font-bold transition-colors"
                            >
                              -
                            </button>
                            <span className="px-3 font-bold text-xs text-on-surface min-w-[24px] text-center">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                              className="px-2 py-0.5 text-on-surface-variant hover:bg-surface-gray text-xs font-bold transition-colors"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => onRemoveItem(item.product.id)}
                        className="p-1.5 text-outline hover:text-fp-red hover:bg-fp-red/5 rounded-md self-start transition-colors"
                        title="Remove Item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex justify-between items-center border-t border-surface-gray">
                  <span className="text-[11px] text-outline font-medium">Double-check your quantities before checking out.</span>
                  <button 
                    onClick={onClearCart}
                    className="text-[11px] font-bold text-fp-red hover:underline focus:outline-none"
                  >
                    Clear Cart
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Subtotal & Promo Input Area (Sticky Bottom) */}
          {cartItems.length > 0 && (
            <div className="border-t border-surface-gray bg-surface-container-low px-6 py-5 space-y-4">
              
              {/* Promo Application Form */}
              <div className="space-y-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input 
                      type="text" 
                      placeholder="Enter Promo Code"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                      className="w-full bg-white border border-outline-variant rounded-lg py-2 pl-8 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-primary uppercase font-bold"
                    />
                    <Tag className="absolute left-2.5 top-1/2 -translate-y-1/2 text-outline h-3.5 w-3.5" />
                  </div>
                  <button 
                    onClick={() => handleApplyPromoCode(promoInput)}
                    className="bg-primary text-white rounded-lg px-4 py-2 text-xs font-bold hover:bg-primary-container transition-colors focus:outline-none"
                  >
                    Apply
                  </button>
                </div>

                {/* Applied code chip status */}
                {appliedPromo && (
                  <div className="flex items-center justify-between bg-green-50 text-green-700 border border-green-200 rounded-lg p-2 text-xs">
                    <div className="flex items-center gap-1.5">
                      <Percent className="h-3.5 w-3.5 text-green-600" />
                      <span>Code <strong>{appliedPromo.code}</strong> applied (${appliedPromo.discountType === 'percentage' ? `${appliedPromo.value}%` : `$${appliedPromo.value.toFixed(2)}`} off)</span>
                    </div>
                    <button onClick={handleRemovePromo} className="text-green-700 hover:text-green-900 font-bold hover:underline">
                      Remove
                    </button>
                  </div>
                )}

                {promoError && <p className="text-xs text-fp-red font-semibold">{promoError}</p>}
                {promoSuccess && !appliedPromo && <p className="text-xs text-green-600 font-semibold">{promoSuccess}</p>}

                {/* Clickable available promos for frictionless user testing */}
                {!appliedPromo && (
                  <div className="pt-1">
                    <span className="text-[10px] text-outline font-semibold block mb-1">RECOMMENDED PROMOS (TAP TO APPLY):</span>
                    <div className="flex flex-col gap-1.5">
                      {PROMO_CODES.map((promo) => {
                        const isEligible = subtotal >= (promo.minSpend || 0);
                        return (
                          <button
                            key={promo.code}
                            disabled={!isEligible}
                            onClick={() => handleApplyPromoCode(promo.code)}
                            className={`text-left p-1.5 rounded border text-[11px] transition-all flex items-center justify-between ${
                              isEligible 
                                ? 'bg-white border-outline-variant hover:border-primary cursor-pointer' 
                                : 'bg-surface-gray border-transparent opacity-60 cursor-not-allowed'
                            }`}
                          >
                            <span>
                              <strong className="text-primary font-bold">{promo.code}</strong>: {promo.description}
                            </span>
                            {!isEligible && (
                              <span className="text-[9px] text-fp-red font-bold">Need ${((promo.minSpend || 0) - subtotal).toFixed(1)} more</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Pricing Totals list */}
              <div className="space-y-1.5 text-xs text-on-surface-variant font-medium">
                <div className="flex justify-between">
                  <span>Cart Subtotal</span>
                  <span className="text-on-surface font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="flex items-center gap-1">
                    Delivery Charge 
                    <span className="group relative cursor-help">
                      <Info className="h-3 w-3 text-outline inline" />
                      <span className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-inverse-surface text-white text-[10px] p-2 rounded shadow-md hidden group-hover:block w-48 text-center leading-normal">
                        Free delivery above $40! Otherwise a standard $5.99 fee is charged.
                      </span>
                    </span>
                  </span>
                  <span className="text-on-surface font-semibold">
                    {deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Discount Coupon ({appliedPromo?.code})</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-on-surface pt-2.5 border-t border-surface-gray/80">
                  <span>Grand Total</span>
                  <span className="text-fp-red text-base font-extrabold">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Secure Checkout CTA button */}
              <button
                onClick={onCheckout}
                className="w-full bg-primary hover:bg-primary-container text-white py-3.5 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 focus:outline-none active:scale-98"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
