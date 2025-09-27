import React from 'react';
import Card from '../components/Card';

const products = [
  { name: 'Solar Modules', description: 'High-efficiency monocrystalline and polycrystalline solar panels with extended warranties', img: 'https://images.prismic.io/sunsave-website/656627d3531ac2845a256954_Howdosolarpanelswork_.jpg?auto=format,compress' },
  { name: 'Rooftop Solutions', description: 'Complete rooftop solar systems with mounting structures and installation services', img: 'https://images.pexels.com/photos/9875439/pexels-photo-9875439.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1' },
  { name: 'Lithium-Ion Batteries', description: 'Advanced energy storage solutions with long lifespan and high efficiency', img: 'https://rics.scene7.com/is/image/rics/WojciechMrozik3Septshutterstock_2336751251cropped?$article-big-img-desktop$&qlt=85,1&op_sharpen=1' },
  { name: 'IP CCTV Cameras', description: 'High-resolution security cameras with night vision and remote access', img: 'https://f.hubspotusercontent40.net/hubfs/5969347/dome%20cctv.jpeg' },
  { name: 'Inverters & UPS', description: 'Reliable power backup solutions for homes and businesses', img: 'https://images.pexels.com/photos/5816295/pexels-photo-5816295.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1' },
  { name: 'Smart Lighting', description: 'Energy-efficient LED lighting solutions with smart controls', img: 'https://images.pexels.com/photos/6207818/pexels-photo-6207818.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1' },
];

const ProductsPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16 animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-blue mb-4">Our Products</h1>
        <p className="text-lg max-w-3xl mx-auto text-gray-600 dark:text-gray-400">
          High-quality security and solar products from leading brands
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <Card key={index} className="overflow-hidden p-0">
            <img src={product.img} alt={product.name} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-600 dark:text-gray-400">{product.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;