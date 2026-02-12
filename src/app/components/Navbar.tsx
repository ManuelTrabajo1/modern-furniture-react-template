import { Search, Heart, ShoppingCart, User, Menu } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-[#E5E7EB] sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-[#1F6F3D] flex items-center justify-center">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <span className="text-xl font-bold text-[#1A1A1A]">Furniture.</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <a href="#" className="text-[#1A1A1A] hover:text-[#1F6F3D] transition-colors relative group">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#1F6F3D] group-hover:w-full transition-all"></span>
            </a>
            <a href="#" className="text-[#1A1A1A] hover:text-[#1F6F3D] transition-colors relative group">
              Shop
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#1F6F3D] group-hover:w-full transition-all"></span>
            </a>
            <a href="#" className="text-[#1A1A1A] hover:text-[#1F6F3D] transition-colors relative group">
              Categories
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#1F6F3D] group-hover:w-full transition-all"></span>
            </a>
            <a href="#" className="text-[#1A1A1A] hover:text-[#1F6F3D] transition-colors relative group">
              About Us
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#1F6F3D] group-hover:w-full transition-all"></span>
            </a>
            <a href="#" className="text-[#1A1A1A] hover:text-[#1F6F3D] transition-colors relative group">
              Contact Us
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#1F6F3D] group-hover:w-full transition-all"></span>
            </a>
            <a href="#" className="text-[#1A1A1A] hover:text-[#1F6F3D] transition-colors relative group">
              Blog
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#1F6F3D] group-hover:w-full transition-all"></span>
            </a>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:text-[#1F6F3D] transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 hover:text-[#1F6F3D] transition-colors relative">
              <Heart className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#F5B301] rounded-full"></span>
            </button>
            <button className="p-2 hover:text-[#1F6F3D] transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#F5B301] rounded-full"></span>
            </button>
            <button className="p-2 hover:text-[#1F6F3D] transition-colors">
              <User className="w-5 h-5" />
            </button>
            
            {/* Mobile menu button */}
            <button 
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#E5E7EB]">
            <div className="flex flex-col gap-4">
              <a href="#" className="text-[#1A1A1A] hover:text-[#1F6F3D] transition-colors">Home</a>
              <a href="#" className="text-[#1A1A1A] hover:text-[#1F6F3D] transition-colors">Shop</a>
              <a href="#" className="text-[#1A1A1A] hover:text-[#1F6F3D] transition-colors">Categories</a>
              <a href="#" className="text-[#1A1A1A] hover:text-[#1F6F3D] transition-colors">About Us</a>
              <a href="#" className="text-[#1A1A1A] hover:text-[#1F6F3D] transition-colors">Contact Us</a>
              <a href="#" className="text-[#1A1A1A] hover:text-[#1F6F3D] transition-colors">Blog</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
