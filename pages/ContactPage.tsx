
import React from 'react';
import Button from '../components/Button';
import { Input, Select, Textarea } from '../components/FormControls';
import { UserIcon, MailIcon, PhoneIcon, BriefcaseIcon, MessageSquareIcon } from '../components/icons';

const ContactPage: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We will be in touch soon.");
  };

  return (
    <div className="container mx-auto px-6 py-16 animate-fade-in-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-blue mb-4">Connect With Us</h1>
        <p className="text-lg max-w-3xl mx-auto text-gray-600 dark:text-gray-400">
          Reach out for cutting-edge security and energy solutions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Contact Info */}
        <div className="lg:col-span-2 bg-light-card dark:bg-dark-card p-8 rounded-lg shadow-xl">
          <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold">Address</h4>
              <p className="text-gray-600 dark:text-gray-400">No. E-397, 6th Cross, Srinidhi Hotel Road, 24th Main Road, HSR Layout, Sector-1, Bengaluru-560102</p>
            </div>
             <div>
              <h4 className="font-semibold">Phone</h4>
              <p className="text-gray-600 dark:text-gray-400">911 316 3618</p>
            </div>
            <div>
              <h4 className="font-semibold">Email</h4>
              <p className="text-gray-600 dark:text-gray-400">sales@nammacctv.com</p>
            </div>
            <div>
              <h4 className="font-semibold">Working Hours</h4>
              <p className="text-gray-600 dark:text-gray-400">Monday-Saturday: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
          <div className="mt-8 rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15555.99341767693!2d77.6389603192083!3d12.90798221884061!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae14a56a5f6e6b%3A0x3345b150c4365753!2sHSR%20Layout%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1688864567890!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
        
        {/* Contact Form */}
        <div className="lg:col-span-3 bg-light-card dark:bg-dark-card p-8 rounded-lg shadow-xl">
          <h2 className="text-2xl font-bold text-center mb-8">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
             <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name *</label>
                  <Input icon={UserIcon} type="text" id="name" placeholder="e.g. Jane Smith" required />
              </div>
               <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Your Email *</label>
                <Input icon={MailIcon} type="email" id="email" placeholder="you@example.com" required />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone Number *</label>
                <Input icon={PhoneIcon} type="tel" id="phone" placeholder="98765 43210" required />
              </div>
               <div>
                <label htmlFor="service" className="block text-sm font-medium mb-2">Service Interested In *</label>
                <Select id="service" required>
                  <option value="" disabled selected>Select a service</option>
                  <option>AI-Powered CCTV Systems</option>
                  <option>Smart Fire Alarm Systems</option>
                  <option>Next-Gen Solar Solutions</option>
                  <option>Biometric Access Control</option>
                  <option>Smart Power Solutions</option>
                  <option>Home Automation</option>
                  <option>Other</option>
                </Select>
              </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">Message *</label>
              <Textarea id="message" rows={5} placeholder="How can we help you today?" required></Textarea>
            </div>
            <div>
              <Button type="submit" className="w-full py-3 mt-2">Send Message</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
