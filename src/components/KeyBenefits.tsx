import React from 'react';
import { TrendingUp, Users, Zap, Shield, Settings, PieChart } from 'lucide-react';

const KeyBenefits = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: 'Scale your channel sales without blocking capital',
      description: 'Enable dealer and vendor growth while preserving cash flow for core operations'
    },
    {
      icon: Users,
      title: 'Give SMEs affordable access to working capital',
      description: 'Provide competitive financing rates through our trusted NBFC partnerships'
    },
    {
      icon: Zap,
      title: 'Unlock receivables and accelerate cash cycles',
      description: 'Convert outstanding invoices to immediate cash flow and reduce DSO'
    },
    {
      icon: Settings,
      title: 'Seamlessly integrate with Tally, GST, and ERP',
      description: 'Connect your existing systems for automated data flow and simplified compliance'
    }
  ];

  return (
    <section className="py-12 bg-neutral-white sm:py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-xl font-semibold text-primary-indigo mb-3 sm:text-2xl sm:mb-4 md:text-3xl lg:text-headline">
            Why Leading Businesses Choose Credflow Capital
          </h2>
          <p className="text-base text-neutral-slateGrey max-w-3xl mx-auto sm:text-lg">
            Comprehensive financing solutions designed for the modern business ecosystem
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.slice(0, 4).map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="text-center p-4 sm:p-6">
                <div className="inline-flex p-3 bg-secondary-teal/10 rounded-xl mb-4 sm:p-4 sm:mb-6">
                  <Icon className="h-6 w-6 text-secondary-teal sm:h-8 sm:w-8" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-charcoal mb-3 sm:text-xl sm:mb-4">
                  {benefit.title}
                </h3>
                <p className="text-sm text-neutral-slateGrey leading-relaxed sm:text-base">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KeyBenefits;