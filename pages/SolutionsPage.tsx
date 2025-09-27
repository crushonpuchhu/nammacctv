import React, { useState } from 'react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

type SolutionTab = 'On-Grid' | 'Off-Grid' | 'Hybrid';

const solutionData = {
  'On-Grid': {
    title: 'On-Grid Solar Solutions',
    description: 'Connect to the utility grid and enjoy seamless power supply with the ability to export excess energy. Our on-grid solutions are perfect for urban areas with reliable grid connectivity.',
    points: [
      'Reduced electricity bills through net metering',
      'Minimal maintenance requirements',
      'Government subsidies and incentives available',
      '25-year performance warranty on panels',
      'Remote monitoring capabilities'
    ],
    img: 'https://images.pexels.com/photos/3779836/pexels-photo-3779836.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1'
  },
  'Off-Grid': {
    title: 'Off-Grid Solar Solutions',
    description: 'Achieve complete energy independence. These systems operate independently of the grid and typically include battery storage. They are perfect for remote locations, farms, or as a robust backup system to ensure power during outages.',
    points: [
      'Complete energy independence from the grid.',
      'No more electricity bills or power outages.',
      'Ideal for remote locations without grid access.',
      'Customizable battery storage options.'
    ],
    img: 'https://paisolar.in/wp-content/uploads/2023/10/portrait-of-young-indian-male-engineer-standing-ne-2023-11-27-05-17-43-utc-scaled.jpg'
  },
  'Hybrid': {
    title: 'Hybrid Solar Solutions',
    description: 'The ultimate solution for uninterrupted power. Hybrid systems combine the benefits of both on-grid and off-grid systems. They are connected to the grid but also have battery storage, ensuring you have power 24/7, even during grid failures.',
    points: [
      'Uninterrupted power supply, even during outages.',
      'Optimize energy usage with smart battery storage.',
      'Benefit from net metering and energy independence.',
      'Maximum flexibility and energy security.'
    ],
    img: 'https://www.evergreensolarpower.com.au/wp-content/uploads/2022/10/b4f3abfd80a8a3a02aa637219516f072.png'
  }
};

const SolutionsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SolutionTab>('On-Grid');
  const activeSolution = solutionData[activeTab];

  return (
    <div className="container mx-auto px-6 py-16 animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-blue mb-4">Our Solutions</h1>
        <p className="text-lg max-w-3xl mx-auto text-gray-600 dark:text-gray-400">
          Comprehensive energy solutions tailored to your specific needs
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-12 bg-light-card dark:bg-dark-card p-2 rounded-lg">
        {(Object.keys(solutionData) as SolutionTab[]).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-semibold rounded-md transition-colors w-full ${
              activeTab === tab 
                ? 'bg-brand-blue text-white shadow-lg' 
                : 'bg-transparent text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {tab} Solutions
          </button>
        ))}
      </div>

      <div className="bg-light-card dark:bg-dark-card p-8 rounded-lg shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">{activeSolution.title}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">{activeSolution.description}</p>
            <ul className="space-y-3 mb-8">
              {activeSolution.points.map((point, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-brand-green mr-3 mt-1">&#10003;</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact"><Button variant="orange">Get Quote</Button></Link>
          </div>
          <div>
            <img src={activeSolution.img} alt={activeSolution.title} className="w-full h-auto object-cover rounded-lg shadow-md" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionsPage;