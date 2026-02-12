import { ArrowRight, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section className="bg-[#F8F9FA] py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-sm px-4 py-2 bg-white rounded-full text-[#6B7280] border border-[#E5E7EB]">
                The Best Online Furniture Store
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] leading-tight">
              Explore Our{' '}
              <span className="text-[#1F6F3D]">Modern Furniture</span>{' '}
              Collection
            </h1>

            <p className="text-lg text-[#6B7280] max-w-lg">
              Discover premium quality furniture that brings comfort and style to your home. 
              From living rooms to bedrooms, find everything you need in one place.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-[#1F6F3D] text-white rounded-lg hover:bg-[#1a5d33] transition-colors shadow-md">
                Shop Now
              </button>
              <button className="px-8 py-4 bg-white text-[#1F6F3D] border-2 border-[#1F6F3D] rounded-lg hover:bg-[#1F6F3D] hover:text-white transition-colors">
                View All Products
              </button>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div 
                    key={i}
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1F6F3D] to-[#15502a] border-2 border-white flex items-center justify-center text-white font-bold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-[#F5B301] text-[#F5B301]" />
                  <span className="font-bold text-[#1A1A1A]">4.9 Ratings</span>
                </div>
                <p className="text-sm text-[#6B7280]">Trusted by 50k+ Customers</p>
              </div>
            </div>
          </div>

          {/* Right Column - Featured Cards */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Main Card - Living Room */}
              <div className="col-span-2 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-[#1A1A1A] mb-1">Living Room</h3>
                  <p className="text-[#6B7280] mb-4">2,500+ Items</p>
                  <div className="absolute top-4 right-4 bg-[#F5B301] text-white px-4 py-2 rounded-full text-sm font-bold">
                    $1,500
                  </div>
                  <button className="w-10 h-10 bg-[#1F6F3D] text-white rounded-full flex items-center justify-center hover:bg-[#1a5d33] transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-4">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1668365011614-9c4a49a0e89d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaXZpbmclMjByb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc3MDY5NzY3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Living Room"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
              </div>

              {/* Secondary Card - Bedroom */}
              <div className="col-span-2 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden">
                <div className="relative z-10 flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">Bed Room</h3>
                    <p className="text-[#6B7280]">1,500+ Items</p>
                  </div>
                  <button className="w-10 h-10 bg-[#1F6F3D] text-white rounded-full flex items-center justify-center hover:bg-[#1a5d33] transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-4">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1768946131535-b90bad125f16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBiZWRyb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc3MDcxOTIyNXww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Bedroom"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
