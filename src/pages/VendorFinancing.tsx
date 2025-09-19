import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, Factory, Clock, TrendingUp, Shield, Handshake } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TalkToExpertForm from '@/components/TalkToExpertForm';

const VendorFinancing = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);
  const benefits = [
    {
      icon: Handshake,
      title: 'Stronger Partnerships',
      description: 'Build lasting vendor relationships with reliable financing support and extended payment terms.'
    },
    {
      icon: TrendingUp,
      title: 'Supply Chain Growth',
      description: 'Enable vendor capacity expansion and improve supply chain efficiency by 40%.'
    },
    {
      icon: Clock,
      title: 'Quick Processing',
      description: 'Vendor onboarding and credit approval completed within 72 hours of application.'
    },
    {
      icon: Shield,
      title: 'Risk Mitigation',
      description: 'Comprehensive vendor assessment and ongoing monitoring for supply chain stability.'
    }
  ];

  const solutions = [
    {
      title: 'Purchase Order Financing',
      description: 'Enable vendors to fulfill large orders with upfront capital against confirmed purchase orders.',
      features: ['PO-backed credit', 'Flexible disbursement', 'Competitive rates']
    },
    {
      title: 'Vendor Credit Lines',
      description: 'Revolving credit facilities for regular suppliers to manage working capital needs.',
      features: ['Revolving credit', 'Usage-based interest', 'Quick renewal']
    },
    {
      title: 'Supply Chain Finance',
      description: 'Comprehensive financing solutions integrated with your procurement and payment cycles.',
      features: ['Automated processes', 'Real-time tracking', 'Invoice management']
    }
  ];

  const workflow = [
    {
      step: 1,
      title: 'Vendor Onboarding',
      description: 'Digital KYC and credit assessment of your vendor network'
    },
    {
      step: 2,
      title: 'Credit Approval',
      description: 'Risk evaluation and credit limit sanctioning within 72 hours'
    },
    {
      step: 3,
      title: 'Order Processing',
      description: 'Automated financing against purchase orders and invoices'
    },
    {
      step: 4,
      title: 'Payment Settlement',
      description: 'Seamless settlement on delivery confirmation and acceptance'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-hero overflow-hidden">
          <div className="absolute inset-0 bg-gradient-subtle opacity-10"></div>
          <div className="relative container text-center text-white">
            <h1 className="text-hero font-bold mb-6 max-w-4xl mx-auto">
              Vendor Financing Solutions
              <span className="block text-secondary-teal">Strengthen Your Supply Chain</span>
            </h1>
            <p className="text-subhead mb-8 text-white/90 max-w-3xl mx-auto">
              Empower your vendor ecosystem with flexible financing solutions. Enable suppliers to scale operations, 
              fulfill larger orders, and deliver consistent quality while strengthening your supply chain partnerships.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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

        {/* Benefits Section */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-headline text-neutral-charcoal mb-4">
                Transform Your Vendor Relationships
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-3xl mx-auto">
                Create a robust, scalable supply chain with financing solutions that benefit both you and your vendors.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.title} className="text-center group">
                    <div className="inline-flex p-4 bg-gradient-secondary rounded-xl mb-6 group-hover:scale-110 transition-transform">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-charcoal mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-neutral-slateGrey">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Solutions Section */}
        <section className="py-20 bg-neutral-lightGrey">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-headline text-neutral-charcoal mb-4">
                Comprehensive Vendor Financing Solutions
              </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {solutions.map((solution) => (
                <div key={solution.title} className="bg-card p-8 rounded-xl shadow-card hover:shadow-elevated transition-shadow">
                  <Factory className="h-12 w-12 text-secondary-teal mb-6" />
                  <h3 className="text-xl font-semibold text-neutral-charcoal mb-4">
                    {solution.title}
                  </h3>
                  <p className="text-neutral-slateGrey mb-6">
                    {solution.description}
                  </p>
                  <ul className="space-y-2">
                    {solution.features.map((feature) => (
                      <li key={feature} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                        <span className="text-sm text-neutral-slateGrey">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow Section */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-headline text-neutral-charcoal mb-4">
                Simple 4-Step Process
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-2xl mx-auto">
                From vendor onboarding to payment settlement - our streamlined process ensures quick, hassle-free financing.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {workflow.map((item, index) => (
                <div key={item.step} className="text-center relative">
                  {/* Connector Line */}
                  {index < workflow.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-secondary-teal to-transparent transform translate-x-2"></div>
                  )}
                  
                  {/* Step Circle */}
                  <div className="relative z-10 inline-flex items-center justify-center w-16 h-16 bg-gradient-secondary rounded-full text-white font-bold text-xl mb-4">
                    {item.step}
                  </div>
                  
                  <h3 className="text-lg font-semibold text-neutral-charcoal mb-3">
                    {item.title}
                  </h3>
                  <p className="text-neutral-slateGrey text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gradient-primary text-white">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-headline mb-4">
                Vendor Financing Impact
              </h2>
              <p className="text-subhead text-white/90 max-w-2xl mx-auto">
                Real results from companies that have transformed their vendor ecosystem with our solutions.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-secondary-teal mb-2">200+</div>
                <div className="text-white/80">Vendor Networks Financed</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-secondary-teal mb-2">₹300Cr+</div>
                <div className="text-white/80">Vendor Credit Facilitated</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-secondary-teal mb-2">40%</div>
                <div className="text-white/80">Improvement in Supply Chain Efficiency</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-secondary-teal mb-2">72hrs</div>
                <div className="text-white/80">Average Approval Time</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-neutral-lightGrey">
          <div className="container text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-headline text-neutral-charcoal mb-6">
                Ready to Strengthen Your Supply Chain?
              </h2>
              <p className="text-body-large text-neutral-slateGrey mb-8">
                Transform your vendor relationships and unlock supply chain growth with our comprehensive financing solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="primary" 
                  size="lg"
                  onClick={() => setIsExpertFormOpen(true)}
                >
                  Talk to Expert
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Compliance Section */}
        <section className="py-12 bg-card">
          <div className="container">
            <div className="bg-neutral-lightGrey p-6 rounded-lg border border-border">
              <p className="text-sm text-neutral-slateGrey leading-relaxed">
                <strong className="text-neutral-charcoal">Regulatory Compliance:</strong> All vendor financing solutions are facilitated through our network of RBI-regulated NBFC and banking partners. 
                Credit approvals, interest rates, and financing terms are subject to vendor credit assessment, KYC compliance, and proper documentation. 
                Credflow Capital is a technology platform that facilitates connections between vendors and lenders, and does not provide direct lending services.
              </p>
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

export default VendorFinancing;