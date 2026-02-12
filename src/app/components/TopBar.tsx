import { Phone, Facebook, Twitter, Instagram } from 'lucide-react';

export function TopBar() {
  return (
    <div className="bg-[#1F6F3D] text-white py-2">
      <div className="container mx-auto px-4 flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4" />
          <span>Call Us: +123-456-789</span>
        </div>
        
        <div className="hidden md:block">
          <p>Sign up and GET 25% OFF for your first order. <span className="underline cursor-pointer">Sign up now</span></p>
        </div>
        
        <div className="flex items-center gap-3">
          <a href="#" className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
            <Facebook className="w-3 h-3" />
          </a>
          <a href="#" className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
            <Twitter className="w-3 h-3" />
          </a>
          <a href="#" className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
            <Instagram className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
