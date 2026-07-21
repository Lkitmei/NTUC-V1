import React, { useState } from 'react';
import { Search, ShoppingCart, MapPin, Menu, X, User, Heart, Compass, LogOut } from 'lucide-react';
import { Product } from '../types';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeSubCategory: string;
  setActiveSubCategory: (cat: string) => void;
  cartCount: number;
  openCart: () => void;
  favoritesCount: number;
  openFavorites: () => void;
  currentAddress: string;
  setAddress: (addr: string) => void;
}

export default function Header({
  searchQuery,
  setSearchQuery,
  activeSubCategory,
  setActiveSubCategory,
  cartCount,
  openCart,
  favoritesCount,
  openFavorites,
  currentAddress,
  setAddress,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [postalInput, setPostalInput] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [password, setPassword] = useState('');
  const [tempAddress, setTempAddress] = useState(currentAddress);

  const categories = ['Groceries', 'Everything Else', 'Pharmacy', 'Wholesale', 'Store Finder'];

  const handlePostalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (postalInput.trim()) {
      const simulatedAddress = `Blk ${Math.floor(Math.random() * 900) + 100} Ang Mo Kio Ave 4, Singapore ${postalInput}`;
      setAddress(simulatedAddress);
      setIsAddressModalOpen(false);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userEmail.trim()) {
      setIsLoggedIn(true);
      setIsLoginModalOpen(false);
    }
  };

  return (
    <nav className="bg-white border-b border-surface-variant sticky top-0 z-50 shadow-xs">
      <div className="flex flex-col w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-2">
        {/* Top bar (location picker, utility links, authentication) */}
        <div className="flex items-center justify-between text-xs text-on-surface-variant pb-2 border-b border-surface-gray">
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-primary font-medium transition-colors hidden sm:inline">Get the app</a>
            <button 
              onClick={() => setIsAddressModalOpen(true)}
              className="flex items-center gap-1 hover:text-primary font-medium transition-colors focus:outline-none"
            >
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span className="truncate max-w-[200px] sm:max-w-xs">
                {currentAddress ? `Deliver to: ${currentAddress}` : 'Enter your address or postal code'}
              </span>
            </button>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={openFavorites} className="hover:text-primary font-medium flex items-center gap-1 transition-colors relative">
              <Heart className="h-3.5 w-3.5" />
              <span>Favorites</span>
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-fp-red text-white text-[9px] px-1 rounded-full font-bold">
                  {favoritesCount}
                </span>
              )}
            </button>
            <a href="#" className="hover:text-primary font-medium transition-colors hidden sm:inline">Help Centre</a>
            <div className="flex items-center gap-2">
              {isLoggedIn ? (
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-primary truncate max-w-[120px]">
                    Hi, {userEmail.split('@')[0]}
                  </span>
                  <button 
                    onClick={() => { setIsLoggedIn(false); setUserEmail(''); }}
                    className="p-1 hover:text-fp-red rounded-lg transition-colors"
                    title="Log Out"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <>
                  <button 
                    onClick={() => { setIsLoginModalOpen(true); }}
                    className="px-3 py-1 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-all text-xs"
                  >
                    Sign up
                  </button>
                  <button 
                    onClick={() => { setIsLoginModalOpen(true); }}
                    className="px-3 py-1 bg-primary text-white rounded-lg font-semibold hover:bg-primary-container transition-all text-xs"
                  >
                    Log in
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Primary Header Area (Logo, Search box, Cart trigger) */}
        <div className="flex items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="lg:hidden p-2 hover:bg-surface-gray rounded-md text-on-surface-variant focus:outline-none"
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setSearchQuery(''); setActiveSubCategory('Groceries'); }}>
              <img 
                alt="FairPrice Logo" 
                className="h-10 w-10 object-contain" 
                src="https://lh3.googleusercontent.com/aida/AP1WRLugE-gf0LRFfcyOzca9YBDdH4TYl0ySeqxdREjGT6WOOfnuh5W1m_bSTvDbRTEkOZb-BGxEDJ8WC3zyFlbU-HgZwLeAaPwp3QxL8pRTMMaQxBy4H3vuEPd81p1-kt3jP1Y_YUl9TrUxk6kj5SaAcRf2CWiOr7ZRaeYXXy7C_REt50c5VpCHxjHSCAhqhglOlMws5re-jdpI-63gzBR3RDRhI-KhA2eoj3YnOkeP5jJbkkOg0bi2ycjH8rc"
                referrerPolicy="no-referrer"
              />
              <span className="font-bold text-lg text-primary tracking-tight hidden sm:inline-block">
                FairPrice <span className="text-fp-red">Online</span>
              </span>
            </div>
          </div>

          {/* Search Box */}
          <div className="flex-1 max-w-2xl relative mx-2 sm:mx-4">
            <div className="relative">
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products, brands or categories"
                className="w-full bg-surface-gray border border-transparent rounded-lg py-2.5 pl-10 pr-10 text-sm placeholder-outline focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all text-on-surface"
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline h-4.5 w-4.5 pointer-events-none" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface-variant"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Cart Icon trigger */}
          <div className="flex items-center gap-2">
            <button 
              onClick={openCart}
              className="flex items-center gap-2 px-4 py-2 bg-primary/5 hover:bg-primary/10 text-primary rounded-full font-bold text-sm transition-all focus:outline-none relative active:scale-95"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="bg-fp-red text-white text-xs px-2 py-0.5 rounded-full font-bold ml-1 min-w-[20px] text-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Category horizontal navigation */}
        <div className="hidden lg:flex items-center gap-6 mt-1 border-t border-surface-gray pt-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveSubCategory(cat)}
              className={`pb-2.5 text-sm font-semibold transition-all relative ${
                activeSubCategory === cat
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="fixed top-0 bottom-0 left-0 w-4/5 max-w-sm bg-white p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-surface-gray mb-6">
                <div className="flex items-center gap-2">
                  <img 
                    alt="FairPrice Logo" 
                    className="h-8 w-8 object-contain" 
                    src="https://lh3.googleusercontent.com/aida/AP1WRLugE-gf0LRFfcyOzca9YBDdH4TYl0ySeqxdREjGT6WOOfnuh5W1m_bSTvDbRTEkOZb-BGxEDJ8WC3zyFlbU-HgZwLeAaPwp3QxL8pRTMMaQxBy4H3vuEPd81p1-kt3jP1Y_YUl9TrUxk6kj5SaAcRf2CWiOr7ZRaeYXXy7C_REt50c5VpCHxjHSCAhqhglOlMws5re-jdpI-63gzBR3RDRhI-KhA2eoj3YnOkeP5jJbkkOg0bi2ycjH8rc"
                    referrerPolicy="no-referrer"
                  />
                  <span className="font-bold text-primary">FairPrice Online</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 hover:bg-surface-gray rounded-md text-on-surface-variant">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase text-outline tracking-wider">Categories</h3>
                <div className="flex flex-col gap-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setActiveSubCategory(cat);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full text-left py-2.5 px-3 rounded-lg text-sm font-semibold transition-all ${
                        activeSubCategory === cat
                          ? 'bg-primary/5 text-primary'
                          : 'text-on-surface-variant hover:bg-surface-gray'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-surface-gray pt-6">
              {isLoggedIn ? (
                <div className="space-y-4">
                  <p className="text-sm font-medium text-on-surface-variant">Logged in as <strong className="text-on-surface font-semibold">{userEmail}</strong></p>
                  <button 
                    onClick={() => { setIsLoggedIn(false); setUserEmail(''); }}
                    className="w-full py-2.5 bg-fp-red/5 text-fp-red border border-fp-red/20 rounded-lg text-sm font-bold hover:bg-fp-red/10 transition-colors"
                  >
                    Log Out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => { setIsLoginModalOpen(true); setIsMobileMenuOpen(false); }}
                    className="py-2.5 text-center border border-primary text-primary rounded-lg text-sm font-semibold hover:bg-primary/5 transition-colors"
                  >
                    Sign Up
                  </button>
                  <button 
                    onClick={() => { setIsLoginModalOpen(true); setIsMobileMenuOpen(false); }}
                    className="py-2.5 text-center bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-container transition-colors"
                  >
                    Log In
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Address/Postal Code Selector Modal */}
      {isAddressModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsAddressModalOpen(false)} />
          <div className="bg-white rounded-xl p-6 shadow-xl w-full max-w-md relative z-10 animate-in fade-in zoom-in-95 duration-150">
            <button 
              onClick={() => setIsAddressModalOpen(false)} 
              className="absolute right-4 top-4 p-1 rounded-md text-on-surface-variant hover:bg-surface-gray transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-on-surface mb-2">Select Delivery Location</h3>
            <p className="text-xs text-on-surface-variant mb-4">
              Enter your Singapore 6-digit postal code to see actual delivery schedules and fresh item availability.
            </p>
            <form onSubmit={handlePostalSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Postal Code (6 digits)</label>
                <input 
                  type="text" 
                  maxLength={6}
                  pattern="\d{6}"
                  placeholder="e.g. 569933"
                  value={postalInput}
                  onChange={(e) => setPostalInput(e.target.value.replace(/\D/g, ''))}
                  className="w-full border border-outline-variant rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div className="border-t border-surface-gray pt-4 flex gap-3 justify-end">
                <button 
                  type="button"
                  onClick={() => {
                    setAddress('Ang Mo Kio Hub, Singapore');
                    setIsAddressModalOpen(false);
                  }}
                  className="px-4 py-2 border border-outline rounded-lg text-xs font-semibold text-on-surface-variant hover:bg-surface-gray transition-colors"
                >
                  Use AMK Hub
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-primary text-white rounded-lg text-xs font-semibold hover:bg-primary-container transition-colors"
                >
                  Apply Location
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Login/Signup Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsLoginModalOpen(false)} />
          <div className="bg-white rounded-xl p-6 shadow-xl w-full max-w-md relative z-10 animate-in fade-in zoom-in-95 duration-150">
            <button 
              onClick={() => setIsLoginModalOpen(false)} 
              className="absolute right-4 top-4 p-1 rounded-md text-on-surface-variant hover:bg-surface-gray transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="text-center mb-6">
              <img 
                alt="FairPrice Logo" 
                className="h-12 w-12 mx-auto object-contain mb-2" 
                src="https://lh3.googleusercontent.com/aida/AP1WRLugE-gf0LRFfcyOzca9YBDdH4TYl0ySeqxdREjGT6WOOfnuh5W1m_bSTvDbRTEkOZb-BGxEDJ8WC3zyFlbU-HgZwLeAaPwp3QxL8pRTMMaQxBy4H3vuEPd81p1-kt3jP1Y_YUl9TrUxk6kj5SaAcRf2CWiOr7ZRaeYXXy7C_REt50c5VpCHxjHSCAhqhglOlMws5re-jdpI-63gzBR3RDRhI-KhA2eoj3YnOkeP5jJbkkOg0bi2ycjH8rc"
                referrerPolicy="no-referrer"
              />
              <h3 className="text-lg font-bold text-on-surface">Welcome to FairPrice Online</h3>
              <p className="text-xs text-on-surface-variant mt-1">Enjoy exclusive deals, personalized lists and faster checkouts</p>
            </div>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Email Address</label>
                <input 
                  type="email" 
                  placeholder="e.g. user@gmail.com"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="w-full border border-outline-variant rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-outline-variant rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <button 
                type="submit"
                className="w-full py-2.5 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-container transition-all shadow-xs"
              >
                Log In / Create Account
              </button>
              <div className="text-center text-[11px] text-outline pt-2">
                By continuing, you agree to our Terms of Use and Privacy Policy.
              </div>
            </form>
          </div>
        </div>
      )}
    </nav>
  );
}
