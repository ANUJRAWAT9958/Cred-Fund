import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Truck, Factory, FileText, Building2, TrendingUp, Banknote } from 'lucide-react';
import TalkToExpertForm from './TalkToExpertForm';

const Solutions = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);
  
  const solutions = [
    {
      title: 'Dealer Financing',
      description: 'Flexible credit solutions for your dealer network to boost sales and inventory management.',
      icon: Truck,
      href: '/solutions/dealer-financing',
      features: ['Quick approvals', 'Competitive rates', 'Digital process']
    },
    {
      title: 'Vendor Financing',
      description: 'Strengthen supplier relationships with tailored financing for your vendor ecosystem.',
      icon: Factory,
      href: '/solutions/vendor-financing',
      features: ['Supply chain optimization', 'Extended payment terms', 'Risk management']
    },
    {
      title: 'Invoice Discounting',
      description: 'Unlock working capital by monetizing your purchase invoices instantly.',
      icon: FileText,
      href: '/solutions/purchase-invoice-discounting',
      features: ['Instant liquidity', 'No collateral', 'Automated process']
    },
    {
      title: 'Asset Leasing',
      description: 'Acquire essential business assets without straining your cash flow.',
      icon: Building2,
      href: '/solutions/asset-leasing',
      features: ['Preserve capital', 'Tax benefits', 'Flexible terms']
    },
    {
      title: 'Working Capital',
      description: 'Maintain smooth operations with our working capital demand loans.',
      icon: TrendingUp,
      href: '/solutions/wcdl',
      features: ['Seasonal financing', 'Growth funding', 'Operational flexibility']
    },
    {
      title: 'Term Loans',
      description: 'Long-term financing solutions for business expansion and capital investments.',
      icon: Banknote,
      href: '/solutions/term-loans',
      features: ['Expansion funding', 'Equipment purchase', 'Infrastructure development']
    }
  ];

  return (
    <section className="py-8 bg-neutral-lightGrey sm:py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-xl font-semibold text-primary-indigo mb-3 sm:text-2xl sm:mb-4 md:text-3xl lg:text-headline">
            Comprehensive Financing Solutions
          </h2>
          <p className="text-sm text-neutral-slateGrey max-w-3xl mx-auto sm:text-base md:text-lg lg:text-body-large">
            From supply chain finance to asset leasing, we offer tailored solutions 
            that fuel business growth across every stage of your journey.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 gap-4 mb-8 sm:gap-6 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-8 md:mb-12">
          {solutions.map((solution) => {
            const Icon = solution.icon;
            return (
              <div
                key={solution.title}
                className="group p-4 md:p-6 lg:p-8 bg-card border border-border rounded-xl shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="mb-4 md:mb-6">
                  <div className="inline-flex p-3 md:p-4 bg-secondary-teal/10 rounded-lg">
                    <Icon className="h-6 w-6 md:h-8 md:w-8 text-secondary-teal" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg md:text-xl font-semibold text-neutral-charcoal mb-2 md:mb-3">
                  {solution.title}
                </h3>
                <p className="text-sm md:text-base text-neutral-slateGrey mb-4 leading-relaxed">
                  {solution.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-4 md:mb-6">
                  {solution.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm md:text-base text-neutral-slateGrey">
                      <div className="w-1.5 h-1.5 bg-secondary-teal rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="bg-gradient-subtle p-6 md:p-8 rounded-2xl">
            <h3 className="text-xl md:text-2xl font-semibold text-neutral-charcoal mb-4 md:mb-6 text-center">
              Need a Custom Solution?
            </h3>
            <p className="text-base md:text-lg text-neutral-slateGrey mb-6 md:mb-8 max-w-2xl mx-auto text-center">
              Our experts can design a financing solution tailored specifically for your business needs and industry requirements.
            </p>
            <div className="text-center">
              <Button 
                variant="primary" 
                size="lg"
                onClick={() => setIsExpertFormOpen(true)}
                className="w-full sm:w-auto"
              >
                Talk to Expert
                <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      <TalkToExpertForm 
        isOpen={isExpertFormOpen}
        onClose={() => setIsExpertFormOpen(false)}
      />
    </section>
  );
};

export default Solutions;