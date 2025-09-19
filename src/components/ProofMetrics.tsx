import React from 'react';
import { TrendingUp, Building2, Clock } from 'lucide-react';

const ProofMetrics = () => {
  const metrics = [
    {
      icon: TrendingUp,
      value: '₹100 Cr+',
      label: 'Planning to Disburse Monthly',
      subtext: 'Target disbursement'
    },
    {
      icon: Building2,
      value: '50+',
      label: 'Anchors Across Sectors',
      subtext: 'Growing ecosystem'
    },
    {
      icon: Clock,
      value: '15-20 Days',
      label: 'DSO Reduction',
      subtext: 'For SME partners'
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
            Proven Impact Across India
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Measurable results that drive real business growth
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className="text-center p-6 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20">
                <div className="inline-flex p-4 bg-white/10 rounded-full mb-6">
                  <Icon className="h-8 w-8 text-secondary-amber" />
                </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                <span className="text-success-green">{metric.value}</span>
              </div>
                <div className="text-lg font-semibold text-white mb-2">
                  {metric.label}
                </div>
                <div className="text-white/80">
                  {metric.subtext}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProofMetrics;