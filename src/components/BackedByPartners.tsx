import React from 'react';

const BackedByPartners = () => {
  const partners = [
    { name: 'Aditya Birla Capital', logo: '/src/assets/aditya-birla-logo.png' },
    { name: 'Trillion Finance', logo: '/src/assets/trillion-finance-logo.png' },
    { name: 'Ugro Capital', logo: '/src/assets/ugro-capital-logo.png' },
    { name: 'Shriram Finance', logo: '/src/assets/shriram-finance-logo.png' },
    { name: 'Northern Arc', logo: '/src/assets/northern-arc-logo.png' },
    { name: 'Vivriti Capital', logo: '/src/assets/vivriti-capital-logo.png' },
  ];

  return (
    <section className="py-8 bg-neutral-lightGrey sm:py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-lg font-semibold text-neutral-charcoal mb-3 sm:text-xl sm:mb-4 md:text-2xl">
            Trusted by Leading Lenders
          </h2>
          <p className="text-sm text-neutral-slateGrey max-w-2xl mx-auto sm:text-base">
            Powered by India's top NBFCs and banks for reliable financing solutions
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-3 items-center justify-items-center sm:grid-cols-3 sm:gap-4 md:gap-6 lg:grid-cols-6 lg:gap-8">
          {partners.map((partner) => (
            <div key={partner.name} className="flex items-center justify-center p-2 sm:p-3 md:p-4">
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
                className="max-h-6 w-auto object-contain filter grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100 sm:max-h-8 md:max-h-10 lg:max-h-12"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BackedByPartners;