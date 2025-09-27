
import React, { useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import { Input } from '../components/FormControls';

const SolarCalculatorPage: React.FC = () => {
  const [propertyType, setPropertyType] = useState('Residential');
  const [costPerUnit, setCostPerUnit] = useState('8');
  const [rooftopArea, setRooftopArea] = useState('500');
  const [unitsConsumed, setUnitsConsumed] = useState('');
  const [electricityBill, setElectricityBill] = useState('');
  const [result, setResult] = useState<any | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cost = parseFloat(costPerUnit);
    let bill = parseFloat(electricityBill);
    let units = parseFloat(unitsConsumed);

    if (isNaN(bill) && isNaN(units)) {
        alert("Please enter either monthly units consumed or the monthly bill amount.");
        return;
    }

    if (!isNaN(bill) && bill > 0) {
        units = bill / cost;
    } else if (!isNaN(units) && units > 0) {
        bill = units * cost;
    } else {
        alert("Please enter a valid value for bill or units.");
        return;
    }
    
    // Simplified calculation logic
    const unitsPerDay = units / 30;
    const systemSize = parseFloat((unitsPerDay / 4).toFixed(2)); // Assuming 4 units per day per kW
    const panelsNeeded = Math.ceil((systemSize * 1000) / 400); // Assuming 400W panels
    const requiredRoofArea = panelsNeeded * 18; // Approx 18 sq ft per 400W panel
    const annualSavings = parseFloat((bill * 12 * 0.9).toFixed(0)); // Assuming 90% savings

    setResult({
      systemSize,
      panelsNeeded,
      requiredRoofArea,
      annualSavings,
      propertyType
    });
  };

  return (
    <div className="container mx-auto px-6 py-16 animate-fade-in-up">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-brand-blue mb-4">Solar Calculator</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Calculate your potential savings with solar energy
          </p>
        </div>

        <Card className="p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-10">
            
            {/* Step 1 */}
            <div>
              <h3 className="text-xl font-semibold mb-6 border-l-4 border-brand-blue pl-4 flex items-center">
                <span className="bg-brand-blue text-white rounded-full h-8 w-8 flex items-center justify-center mr-4">1</span>
                Your Property Details
              </h3>
              <div className="space-y-8 pl-5">
                  <div>
                      <label className="block text-sm font-medium mb-2">Property Type *</label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {['Residential', 'Commercial', 'Industrial'].map(type => (
                              <label key={type} className={`cursor-pointer p-4 border-2 rounded-lg text-center transition-all duration-200 ${propertyType === type ? 'bg-brand-blue text-white border-brand-blue shadow-lg' : 'bg-transparent dark:border-gray-700 hover:border-brand-blue'}`}>
                                  <input type="radio" name="propertyType" value={type} checked={propertyType === type} onChange={(e) => setPropertyType(e.target.value)} className="sr-only" />
                                  <span className="font-semibold">{type}</span>
                              </label>
                          ))}
                      </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                          <label htmlFor="costPerUnit" className="block text-sm font-medium mb-2">Electricity Cost (Per Unit Rs): *</label>
                          <Input type="number" id="costPerUnit" value={costPerUnit} onChange={e => setCostPerUnit(e.target.value)} required />
                      </div>
                      <div>
                          <label htmlFor="rooftopArea" className="block text-sm font-medium mb-2">Rooftop Area (Sq Ft): *</label>
                          <Input type="number" id="rooftopArea" value={rooftopArea} onChange={e => setRooftopArea(e.target.value)} required />
                      </div>
                  </div>
              </div>
            </div>

            {/* Step 2 */}
            <div>
              <h3 className="text-xl font-semibold mb-6 border-l-4 border-brand-orange pl-4 flex items-center">
                <span className="bg-brand-orange text-white rounded-full h-8 w-8 flex items-center justify-center mr-4">2</span>
                Your Monthly Consumption
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 pl-5">Enter either your monthly units or your monthly bill.</p>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center pl-5">
                  <div className="md:col-span-2">
                      <label htmlFor="unitsConsumed" className="block text-sm font-medium mb-2">Units Consumed / Month:</label>
                      <Input type="number" id="unitsConsumed" value={unitsConsumed} onChange={e => { setUnitsConsumed(e.target.value); setElectricityBill(''); }} placeholder="e.g., 1000" />
                  </div>
                  <div className="relative text-center md:col-span-1">
                      <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                      </div>
                      <span className="relative bg-light-card dark:bg-dark-card px-3 font-semibold text-sm text-gray-500">OR</span>
                  </div>
                  <div className="md:col-span-2">
                      <label htmlFor="electricityBill" className="block text-sm font-medium mb-2">Electricity Bill (Rs.) / Month:</label>
                      <Input type="number" id="electricityBill" value={electricityBill} onChange={e => { setElectricityBill(e.target.value); setUnitsConsumed(''); }} placeholder="e.g., 8000" />
                  </div>
              </div>
            </div>

            <div className="text-center pt-6">
              <Button type="submit" variant="green" className="w-full md:w-auto text-lg px-12 py-4">Calculate Savings</Button>
            </div>
          </form>
        </Card>

        <div className="mt-16">
            <h2 className="text-3xl font-bold text-center mb-8">Your Solar Analysis</h2>
            {result ? (
                <Card className="animate-fade-in-up bg-opacity-50">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-x-0 md:divide-x divide-gray-200 dark:divide-gray-700">
                        <div className="p-4">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Recommended System Size</p>
                        <p className="text-4xl font-bold text-brand-orange">{result.systemSize} kW</p>
                        </div>
                        <div className="p-4">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Panels Needed</p>
                        <p className="text-4xl font-bold text-brand-orange">~{result.panelsNeeded}</p>
                        </div>
                        <div className="p-4">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Roof Area Required</p>
                        <p className="text-4xl font-bold text-brand-orange">~{result.requiredRoofArea} sq ft</p>
                        </div>
                        <div className="p-4">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Est. Annual Savings</p>
                        <p className="text-4xl font-bold text-brand-green">₹{result.annualSavings.toLocaleString('en-IN')}</p>
                        </div>
                    </div>
                </Card>
            ) : (
                <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                  <p>Fill out the form and click "Calculate Savings" to see your potential solar savings and system requirements.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default SolarCalculatorPage;
