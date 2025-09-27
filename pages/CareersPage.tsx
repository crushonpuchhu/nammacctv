
import React from 'react';
import Button from '../components/Button';
import { Input, Textarea, FileInput } from '../components/FormControls';
import { UserIcon, MailIcon, PhoneIcon, BriefcaseIcon } from '../components/icons';

const CareersPage: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your application! We will get back to you shortly.");
    // In a real app, you would handle form submission here.
  };

  return (
    <div className="container mx-auto px-6 py-16 animate-fade-in-up">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-brand-blue mb-4">Join Our Team</h1>
            <p className="text-lg max-w-3xl mx-auto text-gray-600 dark:text-gray-400">
               We're always looking for talented individuals who are passionate about technology and sustainability. Join us in our mission to provide cutting-edge security and solar solutions.
            </p>
        </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-2xl font-semibold mb-3">Build Your Career with Namma CCTV</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-6">
            <li>Competitive salaries and benefits</li>
            <li>Continuous learning and development opportunities</li>
            <li>Work with latest technologies</li>
            <li>Flexible work environment</li>
            <li>Growth opportunities</li>
          </ul>
           <p className="text-gray-600 dark:text-gray-400">
                Send us your resume, and we'll contact you when we have an opening that matches your skills and experience.
            </p>
        </div>
        
        <div className="bg-light-card dark:bg-dark-card p-8 rounded-lg shadow-xl">
          <h2 className="text-2xl font-bold text-center mb-8">Submit Your Application</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Full Name *</label>
                <Input icon={UserIcon} type="text" id="name" placeholder="e.g. John Doe" required />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address *</label>
                <Input icon={MailIcon} type="email" id="email" placeholder="you@example.com" required />
              </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone Number *</label>
              <Input icon={PhoneIcon} type="tel" id="phone" placeholder="98765 43210" required />
            </div>
            <div>
              <label htmlFor="position" className="block text-sm font-medium mb-2">Position Interested In</label>
              <Input icon={BriefcaseIcon} type="text" id="position" placeholder="e.g. Solar Technician" />
            </div>
             <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
              <Textarea id="message" rows={4} placeholder="Tell us a bit about yourself..."></Textarea>
            </div>
            <FileInput
              id="resume"
              label="Upload Your Resume *"
              accept=".pdf,.doc,.docx"
              required
            />
            <div>
              <Button type="submit" className="w-full py-3 mt-2">Submit Application</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CareersPage;
