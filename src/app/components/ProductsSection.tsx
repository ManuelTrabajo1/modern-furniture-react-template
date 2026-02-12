import { useState } from 'react';
import { ProductCard } from './ProductCard';

export function ProductsSection() {
  const [activeTab, setActiveTab] = useState('latest');

  const tabs = [
    { id: 'all', label: 'All Products' },
    { id: 'latest', label: 'Latest Products' },
    { id: 'bestsellers', label: 'Best Sellers' },
    { id: 'featured', label: 'Featured Products' }
  ];

  const products = [
    {
      name: 'Modern Velvet Armchair',
      category: 'Chairs',
      price: 299,
      originalPrice: 599,
      discount: 50,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1768946131690-247c5319f0d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcm1jaGFpcnxlbnwxfHx8fDE3NzA3OTQ4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      hasCountdown: true
    },
    {
      name: 'Contemporary Dining Table',
      category: 'Tables',
      price: 899,
      originalPrice: 999,
      discount: 10,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1539624831128-04618668ce81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5pbmclMjB0YWJsZSUyMGZ1cm5pdHVyZXxlbnwxfHx8fDE3NzA3OTQ4NDh8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Modern Office Desk',
      category: 'Desks',
      price: 549,
      originalPrice: 799,
      discount: 30,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1603985585179-3d71c35a537c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwZnVybml0dXJlfGVufDF8fHx8MTc3MDc5NDg0OHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Designer Pendant Light',
      category: 'Lighting',
      price: 199,
      originalPrice: 299,
      discount: 33,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1762423760466-2bb5a3eec495?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW5kYW50JTIwbGlnaHRpbmclMjBsYW1wfGVufDF8fHx8MTc3MDc5NDg0OHww&ixlib=rb-4.1.0&q=80&w=1080',
      hasCountdown: true
    },
    {
      name: 'Luxury Sofa Set',
      category: 'Sofas',
      price: 1499,
      originalPrice: 2999,
      discount: 50,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1759722665935-0967b4e0da93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzb2ZhJTIwY291Y2h8ZW58MXx8fHwxNzcwNzc2OTAwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Minimalist Chair',
      category: 'Chairs',
      price: 249,
      originalPrice: 349,
      discount: 29,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1760716478125-aa948e99ef85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjaGFpciUyMGZ1cm5pdHVyZXxlbnwxfHx8fDE3NzA2OTUzMjN8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Bedroom Furniture Set',
      category: 'Bedroom',
      price: 2199,
      originalPrice: 2999,
      discount: 27,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1768946131535-b90bad125f16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBiZWRyb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc3MDcxOTIyNXww&ixlib=rb-4.1.0&q=80&w=1080',
      hasCountdown: true
    },
    {
      name: 'Living Room Collection',
      category: 'Living Room',
      price: 3299,
      originalPrice: 4999,
      discount: 34,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1668365011614-9c4a49a0e89d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaXZpbmclMjByb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc3MDY5NzY3M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <span className="text-sm px-4 py-2 bg-[#F8F9FA] rounded-full text-[#6B7280] border border-[#E5E7EB] inline-block mb-4">
            Our Products
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-8">Our Products Collections</h2>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#1F6F3D] text-white shadow-md'
                    : 'bg-[#F8F9FA] text-[#6B7280] hover:bg-[#E5E7EB]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-[#1F6F3D] text-white rounded-lg hover:bg-[#1a5d33] transition-colors shadow-md">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
