import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#1F6F3D] flex items-center justify-center">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <span className="text-xl font-bold">Furniture.</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Your trusted partner for premium quality furniture. We bring comfort, 
              style, and elegance to every corner of your home.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#1F6F3D] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#1F6F3D] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#1F6F3D] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-[#1F6F3D] transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#1F6F3D] transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#1F6F3D] transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#1F6F3D] transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-[#1F6F3D] transition-colors">Living Room</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#1F6F3D] transition-colors">Bedroom</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#1F6F3D] transition-colors">Dining Room</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#1F6F3D] transition-colors">Office</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4 text-sm">Subscribe to get special offers and updates</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:border-[#1F6F3D] text-white placeholder-gray-500"
              />
              <button className="p-2 bg-[#1F6F3D] rounded-lg hover:bg-[#1a5d33] transition-colors">
                <Mail className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">© 2026 Furniture. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-[#1F6F3D] transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-[#1F6F3D] transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-[#1F6F3D] transition-colors">Shipping Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
