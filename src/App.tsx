import React, { useState, useEffect, useMemo } from 'react';
import { 
  ChevronRight, 
  MapPin, 
  Phone, 
  Clock, 
  Search, 
  Sparkles, 
  HelpCircle, 
  Heart, 
  CheckCircle2, 
  X,
  Plus,
  Minus,
  ShoppingCart
} from 'lucide-react';
import { Product, CartItem, PromoCode } from './types';
import { PRODUCTS, MOCK_STORES, PROMO_CODES } from './data';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import Footer from './components/Footer';

export default function App() {
  // --- STATES ---
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSubCategory, setActiveSubCategory] = useState('Groceries');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [currentAddress, setCurrentAddress] = useState('53 Ang Mo Kio Ave 3, Singapore 569933');
  const [showHelpCenter, setShowHelpCenter] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [storeSearch, setStoreSearch] = useState('');
  const [storeFilter, setStoreFilter] = useState('All');
  const [bannerAlert, setBannerAlert] = useState<string | null>(null);
  const [selectedStore, setSelectedStore] = useState<typeof MOCK_STORES[0] | null>(null);

  // --- INITIAL LOAD FROM LOCAL STORAGE ---
  useEffect(() => {
    const savedCart = localStorage.getItem('fp_cart');
    const savedFavorites = localStorage.getItem('fp_favorites');
    const savedAddress = localStorage.getItem('fp_address');
    
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse saved cart", e);
      }
    }
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (e) {
        console.error("Failed to parse saved favorites", e);
      }
    }
    if (savedAddress) {
      setCurrentAddress(savedAddress);
    }
  }, []);

  // --- PERSIST TO LOCAL STORAGE (Using Primitive Lengths / Strings to avoid infinite effect triggers) ---
  const cartLength = cartItems.length;
  const favoritesLength = favorites.length;

  useEffect(() => {
    if (cartLength > 0 || cartItems.length === 0) {
      localStorage.setItem('fp_cart', JSON.stringify(cartItems));
    }
  }, [cartItems, cartLength]);

  useEffect(() => {
    localStorage.setItem('fp_favorites', JSON.stringify(favorites));
  }, [favorites, favoritesLength]);

  useEffect(() => {
    localStorage.setItem('fp_address', currentAddress);
  }, [currentAddress]);

  // --- CART MANAGEMENT HANDLERS ---
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevItems.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { product, quantity }];
    });
    
    // Quick success trigger feedback
    setBannerAlert(`Added ${quantity} x ${product.name} to cart!`);
    setTimeout(() => {
      setBannerAlert(null);
    }, 3000);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setAppliedPromo(null);
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleOrderComplete = () => {
    // Empty cart and states upon successful order checkout
    setCartItems([]);
    setAppliedPromo(null);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
  };

  const handleBannerClick = (promoName: string) => {
    setBannerAlert(`Welcome to ${promoName}! We have automatically pre-filtered related daily deals below.`);
    setSearchQuery(promoName.toLowerCase().includes('fresh') ? 'fresh' : 'save');
    setTimeout(() => setBannerAlert(null), 5000);
  };

  // --- FILTER & SEARCH PRODUCT COMPUTATIONS ---
  const filteredProducts = useMemo(() => {
    let list = PRODUCTS;

    // 1. If Category horizontal is Store Finder, we handle separately
    if (activeSubCategory === 'Store Finder') {
      return [];
    }

    // 2. Filter by search query if exists
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      list = list.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.brand?.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.subCategory.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }

    // 3. Filter by active subcategory click (Groceries, Pharmacy, Wholesale, Everything Else)
    if (activeSubCategory && activeSubCategory !== 'Groceries' && !searchQuery) {
      list = list.filter(p => p.subCategory === activeSubCategory);
    }

    return list;
  }, [searchQuery, activeSubCategory]);

  const flashDeals = useMemo(() => 
    filteredProducts.filter(p => p.category === 'Flash Deals'), 
    [filteredProducts]
  );

  const recommendedProducts = useMemo(() => 
    filteredProducts.filter(p => p.category === 'Recommended for you'), 
    [filteredProducts]
  );

  const hotProducts = useMemo(() => 
    filteredProducts.filter(p => p.category === "What's hot now"), 
    [filteredProducts]
  );

  // --- STORE FINDER FILTERED COMPUTATIONS ---
  const filteredStores = useMemo(() => {
    let list = MOCK_STORES;
    if (storeSearch.trim()) {
      const q = storeSearch.toLowerCase();
      list = list.filter(s => s.name.toLowerCase().includes(q) || s.address.toLowerCase().includes(q));
    }
    if (storeFilter !== 'All') {
      list = list.filter(s => s.name.includes(storeFilter));
    }
    return list;
  }, [storeSearch, storeFilter]);

  // Pricing calculations for checkout sync
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = cartSubtotal >= 40 || cartSubtotal === 0 ? 0 : 5.99;
  let promoDiscount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountType === 'percentage') {
      promoDiscount = cartSubtotal * (appliedPromo.value / 100);
    } else {
      promoDiscount = appliedPromo.value;
    }
  }
  const cartGrandTotal = Math.max(0, cartSubtotal + deliveryFee - promoDiscount);

  // FAQ mock list for help center
  const FAQS = [
    {
      q: "How do I qualify for Free Delivery?",
      a: "Spend a minimum of $40.00 net (after discount coupons are applied) on any single order to qualify for Free Next-Day morning delivery. Otherwise, a standard delivery service fee of $5.99 will be charged."
    },
    {
      q: "How long does delivery take?",
      a: "We offer next-day delivery for all orders placed before 10:00 PM. During checkout, you can select your preferred slot: Morning (9:00 AM - 12:00 PM), Afternoon (2:00 PM - 5:00 PM), or Evening (6:00 PM - 9:00 PM)."
    },
    {
      q: "What is FairPrice's fresh items return policy?",
      a: "We guarantee 100% freshness! If you are unsatisfied with the quality of any fresh, chilled, or frozen product upon receipt, notify our delivery agent immediately or contact our Help Center within 24 hours for an instant replacement or refund."
    },
    {
      q: "How do I apply Promo Coupons?",
      a: "Open your cart drawer by clicking the Cart button at the top right, scroll to the Promo Code section, type in your code (e.g. FAIRPRICE5), and click Apply. You can also tap on any of our recommended promo suggestions to apply them instantly!"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-on-surface antialiased">
      
      {/* Header component */}
      <Header 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeSubCategory={activeSubCategory}
        setActiveSubCategory={(cat) => {
          setActiveSubCategory(cat);
          setShowHelpCenter(false); // reset help screen if navigating away
        }}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        openCart={() => setIsCartOpen(true)}
        favoritesCount={favorites.length}
        openFavorites={() => {
          setActiveSubCategory('Groceries');
          setSearchQuery('favorites_only');
          setBannerAlert("Viewing your Favorited grocery items!");
          setTimeout(() => setBannerAlert(null), 3000);
        }}
        currentAddress={currentAddress}
        setAddress={setCurrentAddress}
      />

      {/* Floating alert notification banner banner */}
      {bannerAlert && (
        <div className="bg-primary-container text-white py-3 px-4 text-center text-xs font-semibold flex items-center justify-center gap-2 animate-bounce sticky top-[108px] z-40 shadow-md">
          <Sparkles className="h-4 w-4 text-white animate-spin" />
          <span>{bannerAlert}</span>
        </div>
      )}

      {/* Primary body main area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* HELP CENTER VIEW */}
        {showHelpCenter ? (
          <div className="bg-white rounded-2xl border border-surface-variant p-6 md:p-8 animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-surface-gray pb-4 mb-6">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-6 w-6 text-primary" />
                <h2 className="text-xl font-extrabold text-on-surface">FairPrice Help Centre</h2>
              </div>
              <button 
                onClick={() => setShowHelpCenter(false)}
                className="text-sm font-bold text-primary hover:underline focus:outline-none"
              >
                Return to Storefront
              </button>
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
              <h3 className="text-base font-bold text-on-surface mb-2">Frequently Asked Questions (FAQ)</h3>
              <div className="space-y-3">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className="border border-surface-gray rounded-xl overflow-hidden bg-surface-container-low">
                    <button 
                      onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                      className="w-full text-left p-4 font-bold text-sm text-on-surface hover:bg-surface-gray transition-colors flex items-center justify-between focus:outline-none"
                    >
                      <span>{faq.q}</span>
                      <span className="text-primary font-bold text-lg">{activeFaq === idx ? '−' : '+'}</span>
                    </button>
                    {activeFaq === idx && (
                      <div className="p-4 pt-0 border-t border-surface-gray/40 text-xs text-on-surface-variant leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="bg-primary/5 rounded-2xl p-6 mt-8 border border-primary/10 text-center">
                <h4 className="font-bold text-primary text-sm mb-1">Still need help with your groceries?</h4>
                <p className="text-xs text-on-surface-variant mb-4">Our friendly support assistants are available 24/7 to solve your order inquiries.</p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a href="tel:+6562138000" className="bg-primary text-white font-bold text-xs px-4 py-2.5 rounded-lg hover:bg-primary-container transition-colors">
                    Call Support Hotline
                  </a>
                  <button onClick={() => alert("Simulated Live Chat connected successfully!")} className="bg-white border border-outline text-on-surface font-bold text-xs px-4 py-2.5 rounded-lg hover:bg-surface-gray transition-colors">
                    Start Live Chat
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : activeSubCategory === 'Store Finder' ? (
          /* STORE FINDER VIEW */
          <div className="bg-white rounded-2xl border border-surface-variant p-6 animate-in fade-in duration-200">
            <div className="border-b border-surface-gray pb-4 mb-6">
              <h2 className="text-xl font-extrabold text-on-surface flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" /> FairPrice Store Finder
              </h2>
              <p className="text-xs text-on-surface-variant mt-1">Locate your nearest FairPrice, Finest, or giant Xtra store across Singapore</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Filter and List of physical stores */}
              <div className="lg:col-span-5 space-y-4">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search by neighborhood or road..."
                    value={storeSearch}
                    onChange={(e) => setStoreSearch(e.target.value)}
                    className="w-full bg-surface-gray border border-outline-variant rounded-lg py-2.5 pl-10 pr-4 text-xs focus:ring-2 focus:ring-primary focus:outline-none focus:bg-white text-on-surface"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline h-4 w-4" />
                </div>

                {/* Outlet filter badges */}
                <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
                  {['All', 'Xtra', 'Finest', 'Hub'].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setStoreFilter(filter)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 ${
                        storeFilter === filter
                          ? 'bg-primary text-white'
                          : 'bg-surface-gray text-on-surface-variant hover:bg-surface-container-highest'
                      }`}
                    >
                      {filter === 'All' ? 'All Formats' : `FairPrice ${filter}`}
                    </button>
                  ))}
                </div>

                <div className="divide-y divide-surface-gray max-h-[350px] overflow-y-auto pr-1">
                  {filteredStores.map((store, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => setSelectedStore(store)}
                      className={`py-3 px-3 cursor-pointer rounded-lg transition-all text-left ${
                        selectedStore?.name === store.name 
                          ? 'bg-primary/5 border border-primary/20' 
                          : 'hover:bg-surface-gray border border-transparent'
                      }`}
                    >
                      <h4 className="text-xs font-bold text-on-surface">{store.name}</h4>
                      <p className="text-[11px] text-on-surface-variant truncate mt-1">{store.address}</p>
                      <div className="flex items-center gap-3 text-[10px] text-outline mt-2 font-semibold">
                        <span className="flex items-center gap-0.5"><Clock className="h-3 w-3" /> {store.hours}</span>
                        <span className="flex items-center gap-0.5"><Phone className="h-3 w-3" /> {store.phone}</span>
                      </div>
                    </div>
                  ))}
                  {filteredStores.length === 0 && (
                    <p className="text-xs text-outline py-6 text-center">No outlets match your current search.</p>
                  )}
                </div>
              </div>

              {/* Right Column: Visual Simulated interactive map / store card */}
              <div className="lg:col-span-7 bg-surface-container-low border border-surface-variant/60 rounded-xl p-6 flex flex-col justify-between min-h-[300px]">
                {selectedStore ? (
                  <div className="space-y-4">
                    <span className="inline-block bg-primary text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                      {selectedStore.name.includes('Finest') ? 'FairPrice Finest' : selectedStore.name.includes('Xtra') ? 'FairPrice Xtra' : 'FairPrice Standard'}
                    </span>
                    <h3 className="text-base font-extrabold text-on-surface">{selectedStore.name}</h3>
                    
                    <div className="space-y-3 pt-2 text-xs text-on-surface-variant font-medium">
                      <div className="flex gap-2">
                        <MapPin className="h-4.5 w-4.5 text-primary shrink-0" />
                        <span>{selectedStore.address}</span>
                      </div>
                      <div className="flex gap-2">
                        <Clock className="h-4.5 w-4.5 text-primary shrink-0" />
                        <span>Operating Hours: <strong>{selectedStore.hours}</strong></span>
                      </div>
                      <div className="flex gap-2">
                        <Phone className="h-4.5 w-4.5 text-primary shrink-0" />
                        <span>Customer Hotline: <strong>{selectedStore.phone}</strong></span>
                      </div>
                    </div>

                    {/* Simulated SVG neighborhood Map layout */}
                    <div className="bg-white rounded-lg border border-surface-gray h-44 mt-4 relative overflow-hidden flex items-center justify-center text-center">
                      <div className="absolute inset-0 opacity-15 bg-radial-gradient from-primary to-transparent" />
                      <div className="absolute inset-0 p-3 flex flex-col justify-between">
                        <div className="flex justify-between text-[10px] text-outline">
                          <span>AMK HUB REGION</span>
                          <span>STREET GRID SIMULATOR</span>
                        </div>
                        <div className="text-xs text-primary font-bold animate-pulse">
                          📍 {selectedStore.name}
                        </div>
                        <div className="text-[10px] text-outline">Clicking location opens directions</div>
                      </div>
                      <div className="w-full h-full flex flex-wrap gap-1 opacity-25 p-2">
                        {Array.from({ length: 48 }).map((_, i) => (
                          <div key={i} className="bg-outline h-4.5 w-10 rounded-sm" />
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 flex gap-3">
                      <a 
                        href={`https://maps.google.com/?q=${encodeURIComponent(selectedStore.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary text-white text-xs font-bold px-4 py-2.5 rounded-lg hover:bg-primary-container transition-colors inline-block"
                      >
                        Open Google Maps Direction
                      </a>
                      <button 
                        onClick={() => {
                          setCurrentAddress(selectedStore.address);
                          setBannerAlert(`Deliver address set to: ${selectedStore.name}!`);
                          setTimeout(() => setBannerAlert(null), 3000);
                        }}
                        className="bg-white border border-outline text-on-surface text-xs font-bold px-4 py-2.5 rounded-lg hover:bg-surface-gray transition-colors"
                      >
                        Set Delivery Here
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 flex flex-col items-center justify-center h-full space-y-3">
                    <MapPin className="h-12 w-12 text-outline/40 animate-pulse" />
                    <h3 className="text-sm font-bold text-on-surface">Select a Singapore outlet</h3>
                    <p className="text-xs text-outline max-w-xs">
                      Tap on any of the store cards on the left panel to display hours, customer support telephone, and visual map navigation.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* --- MAIN GROCERY STORE VIEW --- */
          <>
            {/* Hero promo banners slider */}
            <Hero onBannerClick={handleBannerClick} />

            {/* --- FAVORITE FILTER OR NORMAL RESULTS RENDERING --- */}
            {searchQuery === 'favorites_only' ? (
              <section className="animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-surface-gray pb-3 mb-6">
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-lg font-extrabold text-on-surface">Your Favorited Groceries</h2>
                    <span className="text-xs text-outline">({favorites.length} items)</span>
                  </div>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    Clear Filter
                  </button>
                </div>

                {favorites.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-2xl border border-surface-variant">
                    <Heart className="h-12 w-12 text-outline/35 mx-auto mb-3" />
                    <h3 className="text-sm font-bold text-on-surface mb-1">No favorited items yet</h3>
                    <p className="text-xs text-outline max-w-sm mx-auto mb-4">
                      Tap the heart icon on any grocery item to save them here for rapid ordering!
                    </p>
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-container"
                    >
                      Browse Best Sellers
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {PRODUCTS.filter(p => favorites.includes(p.id)).map((product) => (
                      <ProductCard 
                        key={product.id}
                        product={product}
                        isFavorited={true}
                        onToggleFavorite={() => handleToggleFavorite(product.id)}
                        onAddToCart={() => handleAddToCart(product)}
                        onClick={() => setSelectedProduct(product)}
                      />
                    ))}
                  </div>
                )}
              </section>
            ) : searchQuery.trim() ? (
              /* --- SEARCH RESULTS VIEW --- */
              <section className="animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-surface-gray pb-3 mb-6">
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-lg font-extrabold text-on-surface">Search Results for "{searchQuery}"</h2>
                    <span className="text-xs text-outline">({filteredProducts.length} items found)</span>
                  </div>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    Clear Search
                  </button>
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-2xl border border-surface-variant">
                    <h3 className="text-sm font-bold text-on-surface mb-1">No matches found</h3>
                    <p className="text-xs text-outline max-w-sm mx-auto mb-4">
                      Try searching with different terms or check out our category filters above.
                    </p>
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-container"
                    >
                      Reset Storefront
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {filteredProducts.map((product) => (
                      <ProductCard 
                        key={product.id}
                        product={product}
                        isFavorited={favorites.includes(product.id)}
                        onToggleFavorite={() => handleToggleFavorite(product.id)}
                        onAddToCart={() => handleAddToCart(product)}
                        onClick={() => setSelectedProduct(product)}
                      />
                    ))}
                  </div>
                )}
              </section>
            ) : (
              /* --- DEFAULT CATEGORIZED ROWS --- */
              <div className="space-y-10">
                
                {/* 1. FLASH DEALS SECTIONS */}
                {flashDeals.length > 0 && (
                  <section className="animate-in fade-in duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-baseline gap-2">
                        <h2 className="text-lg sm:text-xl font-extrabold text-on-surface">Flash Deals</h2>
                        <span className="text-xs text-on-surface-variant font-medium">Online Exclusive</span>
                      </div>
                      <button 
                        onClick={() => setSearchQuery('deals')} 
                        className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
                      >
                        See all <ChevronRight className="h-4.5 w-4.5" />
                      </button>
                    </div>

                    <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-3 -mx-4 px-4 sm:mx-0 sm:px-0">
                      {flashDeals.map((product) => (
                        <div key={product.id} className="flex-none w-[200px] sm:w-[220px]">
                          <ProductCard 
                            product={product}
                            isFavorited={favorites.includes(product.id)}
                            onToggleFavorite={() => handleToggleFavorite(product.id)}
                            onAddToCart={() => handleAddToCart(product)}
                            onClick={() => setSelectedProduct(product)}
                          />
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 2. RECOMMENDED FOR YOU SECTION */}
                {recommendedProducts.length > 0 && (
                  <section className="animate-in fade-in duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg sm:text-xl font-extrabold text-on-surface">Recommended for you</h2>
                      <button 
                        onClick={() => setSearchQuery('recommended')} 
                        className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
                      >
                        See all <ChevronRight className="h-4.5 w-4.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      {recommendedProducts.map((product) => (
                        <ProductCard 
                          key={product.id}
                          product={product}
                          isFavorited={favorites.includes(product.id)}
                          onToggleFavorite={() => handleToggleFavorite(product.id)}
                          onAddToCart={() => handleAddToCart(product)}
                          onClick={() => setSelectedProduct(product)}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {/* 3. WHAT'S HOT NOW SECTION */}
                {hotProducts.length > 0 && (
                  <section className="animate-in fade-in duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg sm:text-xl font-extrabold text-on-surface">What's hot now</h2>
                      <button 
                        onClick={() => setSearchQuery('hot')} 
                        className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
                      >
                        See all <ChevronRight className="h-4.5 w-4.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                      {hotProducts.map((product) => (
                        <ProductCard 
                          key={product.id}
                          product={product}
                          isFavorited={favorites.includes(product.id)}
                          onToggleFavorite={() => handleToggleFavorite(product.id)}
                          onAddToCart={() => handleAddToCart(product)}
                          onClick={() => setSelectedProduct(product)}
                        />
                      ))}
                    </div>
                  </section>
                )}

              </div>
            )}
          </>
        )}

      </main>

      {/* Slide-out Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        appliedPromo={appliedPromo}
        onApplyPromo={setAppliedPromo}
      />

      {/* Interactive Detail Modal popover */}
      {selectedProduct && (
        <ProductDetailModal 
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(qty) => handleAddToCart(selectedProduct, qty)}
          isFavorited={favorites.includes(selectedProduct.id)}
          onToggleFavorite={() => handleToggleFavorite(selectedProduct.id)}
        />
      )}

      {/* Interactive Checkout Dialog */}
      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        subtotal={cartSubtotal}
        discount={promoDiscount}
        deliveryFee={deliveryFee}
        total={cartGrandTotal}
        currentAddress={currentAddress}
        onOrderComplete={handleOrderComplete}
      />

      {/* Footer component */}
      <Footer 
        onStoreFinderClick={() => {
          setActiveSubCategory('Store Finder');
          setShowHelpCenter(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onHelpClick={() => {
          setShowHelpCenter(true);
          setActiveSubCategory('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

    </div>
  );
}
