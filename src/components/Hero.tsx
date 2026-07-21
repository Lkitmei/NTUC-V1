import React from 'react';

interface HeroProps {
  onBannerClick: (promoType: string) => void;
}

export default function Hero({ onBannerClick }: HeroProps) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8">
      {/* Main Large Banner (Left 8 columns on desktop) */}
      <div 
        onClick={() => onBannerClick("Freshness Guarantee Campaign")}
        className="md:col-span-8 rounded-xl overflow-hidden relative group cursor-pointer shadow-xs border border-surface-variant hover:shadow-md transition-all h-[320px] sm:h-[380px]"
      >
        <div 
          className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-102"
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida/AP1WRLvVm0YHG2qKQmjThy8kX3y8Wxdkrhwvwneb0a_-6s7AX7fA3Ut1G0xyiRBYLC0hzHZgtyUhcBBmKGGLgLVLrY7lVEKfurI37MBfuQK-2g0epGs7pMqZ1Q-SCSf1wC6X3Elnj4jL51KRuGpeH7n0CFOyAWjc4mcWptxZb5Te8koUBNS3cTUEFkgEZMl0vxCe_tr5RPmR2hk7GPlU_Epe3ZSMo79hhFHslO3wUfCEsY6gP9reLr0SHw4fHg')" 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/10 to-transparent flex items-center p-6 sm:p-12">
          <div className="text-white max-w-sm sm:max-w-md">
            <span className="inline-block bg-fp-red text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-3 shadow-xs">
              Online Exclusive
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4 drop-shadow-xs leading-tight sm:leading-none">
              Quality and Freshness Guaranteed
            </h1>
            <p className="text-xs sm:text-sm text-white/95 mb-6 hidden sm:block">
              We source straight from certified farms to ensure you get only the finest cuts, crispest greens, and freshest dairy.
            </p>
            <button className="bg-white text-primary font-bold text-xs sm:text-sm px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg hover:bg-surface-variant transition-all shadow-md active:scale-95">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      {/* Two Side Promo Banners (Right 4 columns on desktop) */}
      <div className="md:col-span-4 flex flex-col gap-4">
        {/* Top Promo Card */}
        <div 
          onClick={() => onBannerClick("Weekly Offers 20% Off")}
          className="h-[150px] sm:h-[182px] rounded-xl overflow-hidden shadow-xs border border-surface-variant cursor-pointer group relative"
        >
          <img 
            alt="Weekly 20% Off Promo" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" 
            src="https://lh3.googleusercontent.com/aida/AP1WRLvqZ27hzoK0jsIDjYO6ybgyfX2HlIdxWsCvhRuqtO5_Fwd5wnVK67Rpxb-3d0TCz5NB8C3LtTZyJTO-o6jcuZu-KZKOrkWob3GOhmyDKD2J1rXTte-BhqVek9dQd08cW4Anre_sbTpFsj-uNHZTdfvdxtvq1lO4zqJziau6SfI8uucIPy5U7247KTmr72GJd9w9AP50Pk9SH7nrgIMlArCtU83QiNmuA4gzPDQnl_0m_2Y-W-fgCKpfZXo"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* Bottom Promo Card */}
        <div 
          onClick={() => onBannerClick("Price Freeze Extended")}
          className="h-[150px] sm:h-[182px] rounded-xl overflow-hidden shadow-xs border border-surface-variant cursor-pointer group relative"
        >
          <img 
            alt="Price Freeze Promo" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" 
            src="https://lh3.googleusercontent.com/aida/AP1WRLtyFdfsyWvwt7p47MfKeBfCeZoEqFQS7dOadI8RBogOTBQspesTMAcnheLKhvt0Quu3iD6DnXCDWmEAmfc7PqeePnuKVRzZ_2GoWUL7_lM5W_QvkjHV1pTtwgt7OuuDKPSJ8oKuxOQTHUcxW12w6DXuH5h5gYHpJkV3j_mMll90VRO7GiVeWMBEw1jgTC-cx1jdnR-luLT8GICfZKi56cH6sGBwohgAHC2-q-X-JTb0Z8yYT14odrJiPQ"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </section>
  );
}
