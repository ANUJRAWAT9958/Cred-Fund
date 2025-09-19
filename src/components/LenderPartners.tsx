import React from 'react';
import adityaBirlaLogo from '@/assets/aditya-birla-logo.png';
import ugroCapitalLogo from '@/assets/ugro-capital-logo.png';
import shriramFinanceLogo from '@/assets/shriram-finance-logo.png';
import northernArcLogo from '@/assets/northern-arc-logo.png';
import vivritiCapitalLogo from '@/assets/vivriti-capital-logo.png';
import trillionFinanceLogo from '@/assets/trillion-finance-logo.png';

const LenderPartners = () => {
  const partners = [
    { name: 'Aditya Birla Finance', logo: adityaBirlaLogo },
    { name: 'Ugro Capital', logo: ugroCapitalLogo },
    { name: 'Trillion Finance', logo: trillionFinanceLogo },
    { name: 'Shriram Finance', logo: shriramFinanceLogo },
    { name: 'Northern Arc', logo: northernArcLogo },
    { name: 'Vivriti Capital', logo: vivritiCapitalLogo },
  ];

  return (
    <section className="py-12 md:py-16 bg-neutral-lightGrey">
      <div className="container mx-auto px-4">
        
        {/* Partners Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8 items-center">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex flex-col items-center p-4 lg:p-6 bg-card rounded-lg shadow-card hover:shadow-elevated transition-all group"
            >
              {/* Company Logo */}
              <div className="w-16 h-16 lg:w-20 lg:h-20 mb-4 group-hover:scale-105 transition-transform rounded-lg overflow-hidden bg-white p-2">
                <img 
                  src={partner.logo} 
                  alt={`${partner.name} logo`}
                  className="w-full h-full object-contain"
                />
              </div>
              
              {/* Partner Name */}
              <h3 className="text-xs lg:text-sm font-medium text-neutral-charcoal text-center leading-tight">
                {partner.name}
              </h3>
            </div>
          ))}
        </div>
        
        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-body text-neutral-slateGrey mb-4">
            Want to explore financing options with our partners?
          </p>
          <a
            href="/lenders-partners"
            className="text-primary-blue hover:text-primary-indigo font-medium transition-colors"
          >
            View All Partners →
          </a>
        </div>
      </div>
    </section>
  );
};

export default LenderPartners;