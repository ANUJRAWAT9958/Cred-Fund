import React from 'react';
import { FileText, Search, Banknote } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      icon: FileText,
      title: 'Apply',
      description: 'Share company KYC, GST, and basic financials through our simple application process.'
    },
    {
      number: '02',
      icon: Search,
      title: 'Credit Assessment',
      description: 'Automated checks with bureau, banking, and anchor data for quick approval decisions.'
    },
    {
      number: '03',
      icon: Banknote,
      title: 'Disbursement',
      description: 'Funds flow into SME/vendor accounts; anchors get paid on time with seamless processing.'
    }
  ];

  return (
    <section className="py-12 bg-neutral-lightTeal sm:py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-xl font-semibold text-neutral-charcoal mb-3 sm:text-2xl sm:mb-4 md:text-3xl lg:text-headline">
            How It Works
          </h2>
          <p className="text-base text-neutral-charcoal max-w-2xl mx-auto sm:text-lg">
            Get financing in three simple steps - from application to disbursement
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative text-center p-4">
                  {/* Step Number */}
                  <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-secondary-amber text-neutral-charcoal font-bold text-xl rounded-full mb-6 shadow-cta">
                    {step.number}
                  </div>
                  
                  {/* Icon */}
                  <div className="inline-flex p-3 md:p-4 bg-white rounded-lg shadow-card mb-6">
                    <Icon className="h-6 w-6 md:h-8 md:w-8 text-secondary-teal" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg md:text-xl font-semibold text-neutral-charcoal mb-3 md:mb-4">
                    {step.title}
                  </h3>
                  <p className="text-sm md:text-base text-neutral-charcoal leading-relaxed">
                    {step.description}
                  </p>
                  
                  {/* Connector Arrow - Only on larger screens */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-secondary-teal"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;