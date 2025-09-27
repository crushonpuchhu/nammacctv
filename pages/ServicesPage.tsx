
import React from 'react';
import Card from '../components/Card';
import { CctvIcon, SolarPanelIcon, FireAlarmIcon, HomeAutomationIcon, BiometricIcon, PowerIcon } from '../components/icons';

const allServices = [
  { icon: CctvIcon, title: 'AI-Powered CCTV Systems', description: 'Advanced surveillance with facial recognition, motion detection, and remote monitoring capabilities for complete property security.', color: 'text-brand-blue' },
  { icon: FireAlarmIcon, title: 'Smart Fire Alarm Systems', description: 'Intelligent fire detection systems with automatic alerts, remote monitoring, and integration with emergency services.', color: 'text-brand-red' },
  { icon: SolarPanelIcon, title: 'Next-Gen Solar Solutions', description: 'High-efficiency solar systems with smart monitoring, lithium-ion battery storage, and AI-powered energy management.', color: 'text-brand-orange' },
  { icon: BiometricIcon, title: 'Biometric Access Control', description: 'Advanced security access systems with fingerprint, facial recognition, and mobile integration for seamless entry management.', color: 'text-brand-green' },
  { icon: PowerIcon, title: 'Smart Power Solutions', description: 'Intelligent UPS systems and power backups with remote monitoring, automatic switching, and energy optimization features.', color: 'text-brand-blue' },
  { icon: HomeAutomationIcon, title: 'Home Automation', description: 'Complete smart home solutions including automated lighting, curtain control, entertainment systems, and voice integration.', color: 'text-brand-orange' },
];

const ServicesPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16 animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-blue mb-4">Our Advanced Services</h1>
        <p className="text-lg max-w-3xl mx-auto text-gray-600 dark:text-gray-400">
          Comprehensive security and energy solutions powered by cutting-edge technology.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {allServices.map((service, index) => (
          <Card key={index} className="flex flex-col">
            <div className="flex items-center mb-4">
              <service.icon className={`w-10 h-10 ${service.color} mr-4`} />
              <h3 className="text-xl font-semibold">{service.title}</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 flex-grow">{service.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;
