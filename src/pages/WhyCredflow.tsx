import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TalkToExpertForm from '../components/TalkToExpertForm';
import { Button } from '@/components/ui/button';
import { Shield, Zap, Users, TrendingUp, CheckCircle, Star, Clock } from 'lucide-react';

const WhyCredflow = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);

  const advantages = [
    {
      icon: Shield,
      title: 'RBI-Regulated Partners',
      description: 'All lending backed by trusted NBFCs and banks with full regulatory compliance'
    },
    {
      icon: Zap,
      title: 'Fast Processing',
      description: 'Quick approvals with automated credit assessment and digital processes'
    },
    {
      icon: Users,
      title: 'Dedicated Support',
      description: 'Relationship managers to guide you through every step'
    },
    {
      icon: TrendingUp,
      title: 'Data-Driven Decisions',
      description: 'Comprehensive underwriting using GST, banking, and bureau data'
    }
  ];

  const metrics = [
    { value: '₹500+ Cr', label: 'Disbursed to Date' },
    { value: '1000+', label: 'SMEs Funded' },
    { value: '50+', label: 'Anchor Partners' },
    { value: '15-20 Days', label: 'DSO Reduction' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-20 bg-gradient-hero text-white">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Why Choose Credflow Capital
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white/90">
                The trusted partner for supply chain financing across India
              </p>
              <Button 
                size="lg" 
                className="bg-[#00BFA6] hover:bg-[#00BFA6]/90"
                onClick={() => setIsExpertFormOpen(true)}
              >
                Get Started Today
              </Button>
            </div>
          </div>
        </section>

        {/* Advantages Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-4">
                Built for Business Growth
              </h2>
              <p className="text-lg text-neutral-slateGrey max-w-2xl mx-auto">
                Experience the difference with our comprehensive financing platform
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {advantages.map((advantage, index) => {
                const Icon = advantage.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="inline-flex p-4 bg-gradient-secondary rounded-xl mb-6">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-charcoal mb-3">
                      {advantage.title}
                    </h3>
                    <p className="text-neutral-slateGrey leading-relaxed">
                      {advantage.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Metrics Section */}
        <section className="py-16 md:py-20 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-4">
                Proven Track Record
              </h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {metrics.map((metric, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary-blue mb-2">
                    {metric.value}
                  </div>
                  <div className="text-neutral-slateGrey">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-primary-blue text-white">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                Ready to Transform Your Business Financing?
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Join thousands of businesses that trust Credflow Capital for their growth
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-[#00BFA6] hover:bg-[#00BFA6]/90"
                  onClick={() => setIsExpertFormOpen(true)}
                >
                  Talk to Expert
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-white text-white hover:bg-white hover:text-primary-blue"
                >
                  View Solutions
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      
      <TalkToExpertForm 
        isOpen={isExpertFormOpen}
        onClose={() => setIsExpertFormOpen(false)}
      />
    </div>
  );
};

export default WhyCredflow;