'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setIsSubmitted(false);
      }, 3000);
    }
  };

  if (!isHydrated) {
    return (
      <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl border border-red-200 p-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 bg-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
            <Icon name="EnvelopeIcon" size={32} variant="outline" className="text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Stay Updated with ConvertFreely
          </h2>
          <p className="text-gray-600 mb-6">
            Get the latest tools, tips, and conversion guides delivered to your inbox
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl border border-red-200 p-8">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-16 h-16 bg-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
          <Icon name="EnvelopeIcon" size={32} variant="outline" className="text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Stay Updated with ConvertFreely
        </h2>
        <p className="text-gray-600 mb-6">
          Get the latest tools, tips, and conversion guides delivered to your inbox
        </p>
        
        {isSubmitted ? (
          <div className="flex items-center justify-center gap-2 text-green-600 font-semibold">
            <Icon name="CheckCircleIcon" size={24} variant="solid" />
            <span>Thank you for subscribing!</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold transition-smooth hover:bg-red-600 whitespace-nowrap"
            >
              Subscribe Now
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default NewsletterSignup;