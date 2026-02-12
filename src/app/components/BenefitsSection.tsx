import { Truck, CreditCard, Headphones } from 'lucide-react';

export function BenefitsSection() {
  const benefits = [
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'On orders over $100'
    },
    {
      icon: CreditCard,
      title: 'Flexible Payment',
      description: 'Multiple payment options'
    },
    {
      icon: Headphones,
      title: '24×7 Support',
      description: 'Dedicated customer service'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-xl hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 rounded-full bg-[#F8F9FA] flex items-center justify-center mb-4 border-2 border-[#1F6F3D]">
                  <Icon className="w-8 h-8 text-[#1F6F3D]" />
                </div>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">{benefit.title}</h3>
                <p className="text-[#6B7280]">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
