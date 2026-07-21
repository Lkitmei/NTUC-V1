import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Landmark, CreditCard, DollarSign, ArrowLeft } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  currentAddress: string;
  onOrderComplete: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  discount,
  deliveryFee,
  total,
  currentAddress,
  onOrderComplete,
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment gateway delay
    setTimeout(() => {
      setIsProcessing(false);
      const generatedId = `FP-${Math.floor(Math.random() * 900000) + 100000}`;
      setOrderId(generatedId);
    }, 2000);
  };

  const handleFinish = () => {
    onOrderComplete();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Background Overlay */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Close trigger (only if not processing/complete) */}
        {!isProcessing && !orderId && (
          <button 
            onClick={onClose}
            className="absolute right-4 top-4 p-1.5 rounded-full bg-surface-gray hover:bg-surface-container-highest text-on-surface-variant transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        {/* --- STATE 1: SUCCESS CONFIRMATION --- */}
        {orderId ? (
          <div className="p-8 text-center space-y-6">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-50 text-green-600 mb-2">
              <CheckCircle2 className="h-10 w-10 animate-bounce" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-extrabold text-on-surface">Order Confirmed!</h3>
              <p className="text-sm text-on-surface-variant max-w-md mx-auto">
                Thank you for shopping with FairPrice Online! Your order <strong className="text-primary font-bold">{orderId}</strong> has been received and is being prepared by our fresh experts.
              </p>
            </div>

            <div className="bg-surface-container-low rounded-xl p-5 text-left max-w-md mx-auto divide-y divide-surface-gray text-xs space-y-3 font-medium text-on-surface-variant">
              <div className="flex justify-between first:pt-0 pb-3">
                <span>Estimated Delivery</span>
                <span className="text-on-surface font-semibold">Tomorrow, 9:00 AM - 12:00 PM</span>
              </div>
              <div className="flex justify-between pt-3 pb-3">
                <span>Deliver To</span>
                <span className="text-on-surface font-semibold truncate max-w-[200px]" title={currentAddress}>
                  {currentAddress}
                </span>
              </div>
              <div className="flex justify-between pt-3 pb-3">
                <span>Payment Method</span>
                <span className="text-on-surface font-semibold">{paymentMethod}</span>
              </div>
              <div className="flex justify-between pt-3 pb-0">
                <span>Total Charge</span>
                <span className="text-fp-red font-bold text-sm">${total.toFixed(2)}</span>
              </div>
            </div>

            <p className="text-xs text-outline max-w-sm mx-auto">
              A copy of your receipt has been sent to your email. You can easily track your fresh delivery agent via the FairPrice app.
            </p>

            <button 
              onClick={handleFinish}
              className="w-full max-w-md bg-primary text-white font-bold py-3.5 rounded-xl hover:bg-primary-container transition-all shadow-md"
            >
              Back to Storefront
            </button>
          </div>
        ) : isProcessing ? (
          /* --- STATE 2: LOADING GATEWAY PROCESSING --- */
          <div className="p-12 text-center space-y-4 flex flex-col items-center justify-center">
            <div className="relative h-12 w-12">
              <div className="absolute inset-0 rounded-full border-4 border-surface-gray" />
              <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            </div>
            <h3 className="text-base font-bold text-on-surface">Securing Payment Gateway...</h3>
            <p className="text-xs text-on-surface-variant max-w-xs leading-relaxed">
              Please do not close this window or hit back. We are processing your order securely.
            </p>
            <div className="flex items-center gap-1 text-[10px] text-outline font-semibold uppercase tracking-wider pt-4">
              <ShieldCheck className="h-4 w-4 text-green-600" />
              <span>PCI-DSS SECURE COMPLIANT</span>
            </div>
          </div>
        ) : (
          /* --- STATE 3: FORM INPUT CHECKOUT --- */
          <form onSubmit={handleSubmit} className="flex flex-col">
            <div className="px-6 py-4 border-b border-surface-gray bg-surface-container-low flex items-center gap-2">
              <button 
                type="button" 
                onClick={onClose} 
                className="p-1 hover:bg-surface-gray rounded-lg text-on-surface-variant"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div>
                <h3 className="text-base font-extrabold text-on-surface">Secure Checkout</h3>
                <p className="text-[11px] text-outline">Complete your details to submit order</p>
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[70vh] overflow-y-auto">
              {/* Left Column: Form Details */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-outline uppercase tracking-wider">Delivery Details</h4>
                
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Victor Tan"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-primary focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Singapore Mobile Number</label>
                  <input 
                    type="tel" 
                    placeholder="e.g. 8123 4567"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                    className="w-full border border-outline-variant rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-primary focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Delivery Address</label>
                  <div className="w-full bg-surface-container-low rounded-lg p-2.5 border border-surface-variant text-xs text-on-surface font-semibold truncate">
                    {currentAddress || 'Ang Mo Kio Hub, Singapore'}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Driver Instructions (Optional)</label>
                  <textarea 
                    rows={2}
                    placeholder="e.g. Leave package outside on the shoe cabinet, ring doorbell."
                    value={deliveryInstructions}
                    onChange={(e) => setDeliveryInstructions(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Right Column: Payment Method & Totals */}
              <div className="space-y-5">
                <h4 className="text-xs font-bold text-outline uppercase tracking-wider">Payment Method</h4>
                
                {/* Method selector options */}
                <div className="space-y-2">
                  <button 
                    type="button"
                    onClick={() => setPaymentMethod('Credit Card')}
                    className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                      paymentMethod === 'Credit Card' 
                        ? 'border-primary bg-primary/5 font-bold text-primary' 
                        : 'border-outline-variant hover:bg-surface-gray'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      <span>Credit or Debit Card</span>
                    </div>
                    <span className="text-[10px] text-outline">Visa/Mastercard</span>
                  </button>

                  <button 
                    type="button"
                    onClick={() => setPaymentMethod('PayLah!')}
                    className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                      paymentMethod === 'PayLah!' 
                        ? 'border-primary bg-primary/5 font-bold text-primary' 
                        : 'border-outline-variant hover:bg-surface-gray'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Landmark className="h-4 w-4" />
                      <span>DBS PayLah! / PayNow</span>
                    </div>
                    <span className="text-[10px] text-outline font-semibold">Instant Scan</span>
                  </button>

                  <button 
                    type="button"
                    onClick={() => setPaymentMethod('Cash on Delivery')}
                    className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                      paymentMethod === 'Cash on Delivery' 
                        ? 'border-primary bg-primary/5 font-bold text-primary' 
                        : 'border-outline-variant hover:bg-surface-gray'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      <span>Cash on Delivery (COD)</span>
                    </div>
                    <span className="text-[10px] text-outline">Pay upon arrival</span>
                  </button>
                </div>

                {/* Subtotal summary review */}
                <div className="bg-surface-container-low rounded-xl p-4 space-y-2 text-xs">
                  <h5 className="font-bold text-on-surface mb-2">Order Summary</h5>
                  <div className="flex justify-between text-on-surface-variant font-medium">
                    <span>Subtotal ({cartItems.length} items)</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600 font-bold">
                      <span>Discount</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-on-surface-variant font-medium">
                    <span>Delivery Fee</span>
                    <span>{deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-on-surface pt-2.5 border-t border-surface-gray">
                    <span>Total Bill</span>
                    <span className="text-fp-red text-base font-extrabold">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Form Button */}
            <div className="px-6 py-4 bg-surface-container-low border-t border-surface-gray flex justify-between items-center">
              <span className="text-[10px] text-outline font-semibold flex items-center gap-1 uppercase">
                <ShieldCheck className="h-4 w-4 text-green-600 inline" /> PCI-DSS Secure Encryption
              </span>
              <button 
                type="submit"
                className="bg-primary text-white font-bold py-3 px-6 rounded-xl hover:bg-primary-container text-xs transition-colors shadow-md flex items-center gap-1.5 focus:outline-none"
              >
                <span>Authorize Payment (${total.toFixed(2)})</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
