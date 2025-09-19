import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { TrendingUp, Users, Shield } from 'lucide-react';
import TalkToExpertForm from './TalkToExpertForm';
import heroSupplyChain from '@/assets/hero-supply-chain.png';

const Hero = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroSupplyChain} 
          alt="Supply Chain Financing" 
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white pt-16 pb-8">
        <div className="max-w-4xl mx-auto">
          {/* Headline - Mobile First Responsive */}
          <h1 className="text-hero font-bold mb-4 leading-tight md:text-5xl lg:text-6xl md:mb-6">
            Financing growth for India's Businesses
            <span className="block text-secondary-teal mt-2 md:mt-1">and their supply chains</span>
          </h1>
          
          {/* Subheadline - Mobile First Responsive */}
          <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-6 md:mb-8 text-white/90 max-w-2xl mx-auto lg:max-w-3xl">
            Dealer, vendor, and SME financing solutions powered by India's leading NBFCs and banks.
          </p>
          
          {/* CTAs - Mobile First Stack */}
          <div className="flex flex-col gap-4 items-center mb-8 sm:flex-row sm:justify-center sm:mb-12 md:gap-6">
            <Button 
              variant="primary"
              size="lg" 
              className="w-full sm:w-auto"
              onClick={() => setIsExpertFormOpen(true)}
            >
              Talk to Expert
            </Button>
          </div>
          
          {/* Trust Indicators - Mobile First */}
          <div className="grid grid-cols-1 gap-6 text-center sm:grid-cols-3 sm:gap-8">
            <div className="flex flex-col items-center">
              <div className="bg-white/10 rounded-full p-3 mb-3 sm:p-4 sm:mb-4">
                <TrendingUp className="h-6 w-6 text-secondary-teal sm:h-8 sm:w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-1 sm:text-xl sm:mb-2">₹500+ Cr</h3>
              <p className="text-white/80 text-sm sm:text-base">Disbursed to Date</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white/10 rounded-full p-3 mb-3 sm:p-4 sm:mb-4">
                <Users className="h-6 w-6 text-secondary-teal sm:h-8 sm:w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-1 sm:text-xl sm:mb-2">1000+</h3>
              <p className="text-white/80 text-sm sm:text-base">SMEs Funded</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white/10 rounded-full p-3 mb-3 sm:p-4 sm:mb-4">
                <Shield className="h-6 w-6 text-secondary-teal sm:h-8 sm:w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-1 sm:text-xl sm:mb-2">RBI Compliant</h3>
              <p className="text-white/80 text-sm sm:text-base">Regulated Partners</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-4 w-16 h-16 bg-secondary-teal rounded-full opacity-20 blur-xl sm:left-10 sm:w-20 sm:h-20"></div>
      <div className="absolute bottom-1/4 right-4 w-24 h-24 bg-secondary-amber rounded-full opacity-20 blur-xl sm:right-10 sm:w-32 sm:h-32"></div>
      
      <TalkToExpertForm 
        isOpen={isExpertFormOpen}
        onClose={() => setIsExpertFormOpen(false)}
      />
    </section>
  );
};

export default Hero;