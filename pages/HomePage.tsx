import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { 
  CctvIcon, 
  FireAlarmIcon, 
  SolarPanelIcon, 
  BiometricIcon, 
  PowerIcon, 
  HomeAutomationIcon,
  RooftopIcon,
  BatteryIcon,
  InverterIcon,
  LightbulbIcon,
} from '../components/icons';
import RipplesCanvas from '../components/RipplesCanvas';

const services = [
  { icon: CctvIcon, title: 'AI-Powered CCTV Systems', description: 'Advanced surveillance with facial recognition, motion detection, and remote monitoring capabilities for complete property security.', color: 'text-brand-blue' },
  { icon: FireAlarmIcon, title: 'Smart Fire Alarm Systems', description: 'Intelligent fire detection systems with automatic alerts, remote monitoring, and integration with emergency services.', color: 'text-brand-red' },
  { icon: SolarPanelIcon, title: 'Next-Gen Solar Solutions', description: 'High-efficiency solar systems with smart monitoring, lithium-ion battery storage, and AI-powered energy management.', color: 'text-brand-orange' },
  { icon: BiometricIcon, title: 'Biometric Access Control', description: 'Advanced security access systems with fingerprint, facial recognition, and mobile integration for seamless entry management.', color: 'text-brand-green' },
  { icon: PowerIcon, title: 'Smart Power Solutions', description: 'Intelligent UPS systems and power backups with remote monitoring, automatic switching, and energy optimization features.', color: 'text-brand-blue' },
  { icon: HomeAutomationIcon, title: 'Home Automation', description: 'Complete smart home solutions including automated lighting, curtain control, entertainment systems, and voice integration.', color: 'text-brand-orange' },
];

const products = [
  { icon: SolarPanelIcon, name: 'Solar Modules', description: 'High-efficiency monocrystalline and polycrystalline solar panels with extended warranties', color: 'text-brand-orange' },
  { icon: RooftopIcon, name: 'Rooftop Solutions', description: 'Complete rooftop solar systems with mounting structures and installation services', color: 'text-brand-blue' },
  { icon: BatteryIcon, name: 'Lithium-Ion Batteries', description: 'Advanced energy storage solutions with long lifespan and high efficiency', color: 'text-brand-green' },
  { icon: CctvIcon, name: 'IP CCTV Cameras', description: 'High-resolution security cameras with night vision and remote access', color: 'text-brand-red' },
  { icon: InverterIcon, name: 'Inverters & UPS', description: 'Reliable power backup solutions for homes and businesses', color: 'text-brand-blue' },
  { icon: LightbulbIcon, name: 'Smart Lighting', description: 'Energy-efficient LED lighting solutions with smart controls', color: 'text-brand-orange' },
];

const HomePage: React.FC = () => {
    const [typedText, setTypedText] = useState('');
    const [textIndex, setTextIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const textOptions = [
        "Future-Proof Security Solutions",
        "High-Efficiency Solar Power",
        "Complete Smart Automation",
    ];

    useEffect(() => {
        const handleTyping = () => {
            const currentText = textOptions[textIndex];
            const updatedText = isDeleting
                ? currentText.substring(0, typedText.length - 1)
                : currentText.substring(0, typedText.length + 1);

            setTypedText(updatedText);

            if (!isDeleting && updatedText === currentText) {
                setTimeout(() => setIsDeleting(true), 2000);
            } else if (isDeleting && updatedText === '') {
                setIsDeleting(false);
                setTextIndex((prev) => (prev + 1) % textOptions.length);
            }
        };

        const typingSpeed = isDeleting ? 100 : 150;
        const timer = setTimeout(handleTyping, typingSpeed);

        return () => clearTimeout(timer);
    }, [typedText, isDeleting, textIndex]);


  return (
    <div className="animate-fade-in-up">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-center text-white bg-black overflow-hidden">
        <div className="absolute inset-0 z-0">
          <RipplesCanvas />
        </div>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 p-6">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight min-h-[150px] md:min-h-[80px]">
            {typedText}
            <span className="border-r-4 border-brand-blue animate-blink-cursor" aria-hidden="true"></span>
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-300 mb-8">
            Advanced CCTV systems, solar energy solutions, and smart automation for homes and businesses in Bengaluru
          </p>
          <Link to="/contact"><Button variant="primary">Get Free Consultation</Button></Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-light-bg dark:bg-dark-bg">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-brand-blue">Our Advanced Services</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            Comprehensive security and energy solutions powered by cutting-edge technology
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index}>
                <div className="flex justify-center mb-4">
                  <service.icon className={`w-12 h-12 ${service.color}`} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{service.description}</p>
                 <Link to="/services" className="text-brand-blue font-semibold mt-4 inline-block hover:underline">
                  Learn More &rarr;
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-light-card dark:bg-dark-card">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-brand-orange">Our Products</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            High-quality security and solar products from leading brands
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card key={index}>
                <div className="flex justify-center mb-4">
                  <product.icon className={`w-12 h-12 ${product.color}`} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 dark:text-gray-400">{product.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white">
        <div className="container mx-auto px-6 py-16 text-center">
            <h2 className="text-3xl font-bold mb-4">Connect With Us</h2>
            <p className="max-w-2xl mx-auto mb-8">
                Reach out for cutting-edge security and energy solutions
            </p>
            <Link to="/contact">
                <Button variant="primary">
                    Get In Touch
                </Button>
            </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;