import { ImageWithFallback } from './figma/ImageWithFallback';

export function FeaturedCategories() {
  const categories = [
    {
      title: 'Chairs',
      itemCount: '1500+',
      subcategories: ['Office Chairs', 'Dining Chairs', 'Lounge Chairs', 'Bar Stools'],
      image: 'https://images.unsplash.com/photo-1760716478125-aa948e99ef85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjaGFpciUyMGZ1cm5pdHVyZXxlbnwxfHx8fDE3NzA2OTUzMjN8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Sofa',
      itemCount: '750+',
      subcategories: ['Sectionals', 'Loveseats', 'Sleeper Sofas', 'Recliners'],
      image: 'https://images.unsplash.com/photo-1759722665935-0967b4e0da93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzb2ZhJTIwY291Y2h8ZW58MXx8fHwxNzcwNzc2OTAwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Lighting',
      itemCount: '450+',
      subcategories: ['Pendant Lights', 'Floor Lamps', 'Table Lamps', 'Chandeliers'],
      image: 'https://images.unsplash.com/photo-1762423760466-2bb5a3eec495?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW5kYW50JTIwbGlnaHRpbmclMjBsYW1wfGVufDF8fHx8MTc3MDc5NDg0OHww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  return (
    <section className="py-20 bg-[#F8F9FA]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-sm px-4 py-2 bg-white rounded-full text-[#6B7280] border border-[#E5E7EB] inline-block mb-4">
            Explore Categories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A]">Featured Categories</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-8 group hover:-translate-y-1 duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-sm text-[#6B7280] mb-1 block">{category.itemCount} Items</span>
                  <h3 className="text-2xl font-bold text-[#1A1A1A] group-hover:text-[#1F6F3D] transition-colors">
                    {category.title}
                  </h3>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                {category.subcategories.map((subcat, idx) => (
                  <li key={idx} className="text-[#6B7280] hover:text-[#1F6F3D] transition-colors cursor-pointer flex items-center gap-2">
                    <span className="w-1 h-1 bg-[#1F6F3D] rounded-full"></span>
                    {subcat}
                  </li>
                ))}
              </ul>

              <div className="relative overflow-hidden rounded-xl">
                <ImageWithFallback 
                  src={category.image}
                  alt={category.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
