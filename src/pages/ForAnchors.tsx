import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Users, Zap, Shield, Target, CheckCircle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TalkToExpertForm from '../components/TalkToExpertForm';

const ForAnchors = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Higher Throughput',
      description: 'Enable dealer and vendor growth without capital strain'
    },
    {
      icon: Users,
      title: 'Lower DSO',
      description: 'Get paid upfront while extending flexible credit terms'
    },
    {
      icon: Shield,
      title: 'Stronger Channel Loyalty',
      description: 'Build deeper relationships through financial enablement'
    }
  ];

  const solutions = [
    'Dealer Financing - Scale your dealer network',
    'Vendor Financing - Support supplier ecosystem',
    'Purchase Invoice Discounting - Accelerate payables',
    'Supply Chain Finance - End-to-end ecosystem support'
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-gradient-subtle opacity-10"></div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl lg:text-hero font-bold mb-6 leading-tight">
              Power your ecosystem with
              <span className="block text-secondary-teal">embedded finance</span>
            </h1>
            
            <p className="text-lg md:text-xl lg:text-subhead mb-8 text-white/90 max-w-3xl mx-auto">
              Anchors face a common challenge—growing sales and ensuring vendor reliability without blocking cash. 
              Credflow Capital's solutions extend credit limits to your dealers and vendors, while you get paid upfront. 
              Outcome: higher throughput, lower DSO, stronger channel loyalty.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                variant="secondary" 
                size="lg" 
                className="shadow-cta"
                onClick={() => setIsExpertFormOpen(true)}
              >
                Talk to Expert
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-headline font-semibold text-neutral-charcoal mb-4">
              Benefits for Anchors
            </h2>
            <p className="text-lg text-neutral-slateGrey max-w-2xl mx-auto">
              Transform your supply chain with embedded financing solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center p-6">
                  <div className="inline-flex p-4 bg-gradient-secondary rounded-xl mb-6">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-charcoal mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-neutral-slateGrey leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-16 md:py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl lg:text-headline font-semibold text-neutral-charcoal mb-4">
                Our Solutions for Anchors
              </h2>
              <p className="text-lg text-neutral-slateGrey">
                Comprehensive financing options tailored for anchor businesses
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {solutions.map((solution, index) => (
                <div key={index} className="flex items-center p-6 bg-card rounded-lg border border-border">
                  <CheckCircle className="h-6 w-6 text-success mr-4 flex-shrink-0" />
                  <span className="text-neutral-charcoal font-medium">{solution}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary-indigo">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              Ready to Scale Your Ecosystem?
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Join leading anchors who are already transforming their supply chains with Credflow Capital
            </p>
            <Button 
              variant="secondary" 
              size="lg" 
              className="shadow-cta"
              onClick={() => setIsExpertFormOpen(true)}
            >
              Talk to Expert
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      
      <TalkToExpertForm 
        isOpen={isExpertFormOpen}
        onClose={() => setIsExpertFormOpen(false)}
      />
    </div>
  );
};

export default ForAnchors;