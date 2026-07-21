import React from 'react';
import { Facebook, Instagram, Youtube, HelpCircle, MapPin, Briefcase, FileText, Lock } from 'lucide-react';

interface FooterProps {
  onStoreFinderClick: () => void;
  onHelpClick: () => void;
}

export default function Footer({ onStoreFinderClick, onHelpClick }: FooterProps) {
  return (
    <footer className="bg-surface-container-high border-t border-outline-variant mt-12">
      {/* Top 4-column link directory */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Brand Information */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-primary">FairPrice</h3>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            Your favorite neighborhood grocery store, now online. Bringing you fresh products, daily deals, and trusted service straight to your doorstep.
          </p>
          <div className="flex gap-3">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-full bg-outline/25 flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white transition-colors"
              title="Follow us on Facebook"
            >
              <Facebook className="h-4.5 w-4.5" />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-full bg-outline/25 flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white transition-colors"
              title="Follow us on Instagram"
            >
              <Instagram className="h-4.5 w-4.5" />
            </a>
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-9 h-9 rounded-full bg-outline/25 flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white transition-colors"
              title="Subscribe on YouTube"
            >
              <Youtube className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        {/* Corporate Links */}
        <div>
          <h4 className="font-bold mb-4 text-on-surface text-sm">About Us</h4>
          <ul className="space-y-2 text-xs font-semibold text-on-surface-variant">
            <li>
              <a href="#" className="hover:text-fp-red transition-colors flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" /> About FairPrice Group
              </a>
            </li>
            <li>
              <button 
                onClick={onHelpClick}
                className="hover:text-fp-red transition-colors text-left flex items-center gap-1.5 focus:outline-none"
              >
                <HelpCircle className="h-3.5 w-3.5" /> Help Center
              </button>
            </li>
            <li>
              <a href="#" className="hover:text-fp-red transition-colors flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5" /> Careers
              </a>
            </li>
            <li>
              <button 
                onClick={onStoreFinderClick}
                className="hover:text-fp-red transition-colors text-left flex items-center gap-1.5 focus:outline-none"
              >
                <MapPin className="h-3.5 w-3.5" /> Store Locator
              </button>
            </li>
          </ul>
        </div>

        {/* Membership Links */}
        <div>
          <h4 className="font-bold mb-4 text-on-surface text-sm">Memberships</h4>
          <ul className="space-y-2 text-xs font-semibold text-on-surface-variant">
            <li>
              <a href="#" className="hover:text-fp-red transition-colors">Digital Club</a>
            </li>
            <li>
              <a href="#" className="hover:text-fp-red transition-colors">Just Wine Club</a>
            </li>
            <li>
              <a href="#" className="hover:text-fp-red transition-colors">Link Rewards</a>
            </li>
            <li>
              <a href="#" className="hover:text-fp-red transition-colors">Corporate Membership</a>
            </li>
          </ul>
        </div>

        {/* App download section */}
        <div>
          <h4 className="font-bold mb-4 text-on-surface text-sm">Download Our App</h4>
          <p className="text-xs text-outline mb-3">Get the complete mobile experience with rapid delivery status tracking.</p>
          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5">
            <a 
              href="https://apps.apple.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-black hover:bg-black/90 text-white rounded-lg px-4 py-2 flex items-center gap-2.5 transition-all w-40 text-left border border-white/10"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.1,16.67C20.08,16.74 19.67,18.11 18.71,19.5M15.97,4.17C16.63,3.37 17.07,2.28 16.95,1C16,1.04 14.9,1.6 14.24,2.38C13.68,3.04 13.19,4.14 13.34,5.39C14.39,5.47 15.4,4.88 15.97,4.17Z"/>
              </svg>
              <div>
                <span className="block text-[9px] text-white/65 uppercase tracking-wider font-semibold">Download on the</span>
                <span className="block text-xs font-bold leading-tight">App Store</span>
              </div>
            </a>
            <a 
              href="https://play.google.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-black hover:bg-black/90 text-white rounded-lg px-4 py-2 flex items-center gap-2.5 transition-all w-40 text-left border border-white/10"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M3,5.27V18.73L16.55,12L3,5.27M17.87,11.33L19.5,12.13C19.81,12.28 19.81,12.72 19.5,12.87L17.87,13.67L14.73,12L17.87,11.33M3,3.41C3,3.09 3.32,2.9 3.61,3.04L20.44,11.27C20.76,11.43 20.76,11.89 20.44,12.05L3.61,20.29C3.32,20.43 3,20.24 3,19.92V3.41Z"/>
              </svg>
              <div>
                <span className="block text-[9px] text-white/65 uppercase tracking-wider font-semibold">Get it on</span>
                <span className="block text-xs font-bold leading-tight">Google Play</span>
              </div>
            </a>
          </div>
        </div>

      </div>

      {/* Footer bottom terms copyright banner */}
      <div className="border-t border-outline-variant/30 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <span className="text-xs text-on-surface-variant font-medium">
          © {new Date().getFullYear()} NTUC FairPrice Co-operative Ltd. All Rights Reserved.
        </span>
        <div className="flex gap-6 text-xs text-on-surface-variant font-semibold">
          <a href="#" className="hover:text-primary transition-colors flex items-center gap-1">
            <Lock className="h-3 w-3" /> Terms &amp; Conditions
          </a>
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
