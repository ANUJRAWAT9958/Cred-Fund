import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, Clock, Shield, TrendingUp, Users, Banknote } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TalkToExpertForm from '@/components/TalkToExpertForm';

const DealerFinancing = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);
  const benefits = [
    {
      icon: Clock,
      title: 'Quick Approvals',
      description: 'Get your dealers financed within 24-48 hours with our streamlined digital process.'
    },
    {
      icon: TrendingUp,
      title: 'Boost Sales',
      description: 'Increase dealer purchase volumes by 30-50% with readily available credit facilities.'
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Comprehensive credit assessment and risk mitigation for your dealer network.'
    },
    {
      icon: Users,
      title: 'Network Expansion',
      description: 'Enable more dealers to join your network with accessible financing solutions.'
    }
  ];

  const features = [
    'Flexible credit limits from ₹5 Lakhs to ₹50 Crores',
    'Competitive interest rates starting from 12% per annum',
    'Minimal documentation and digital KYC process',
    'Real-time tracking and reporting dashboard',
    'Customizable repayment schedules',
    'Integration with your existing ERP systems'
  ];

  const useCases = [
    {
      industry: 'Automobile',
      scenario: 'Vehicle inventory financing for dealer network expansion',
      impact: '40% increase in dealer sales volume'
    },
    {
      industry: 'FMCG',
      scenario: 'Working capital for distributor network growth',
      impact: '60% faster inventory turnover'
    },
    {
      industry: 'Electronics',
      scenario: 'Product financing for retail partner network',
      impact: '35% expansion in dealer network size'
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
              Dealer Financing Solutions
              <span className="block text-secondary-teal">Empower Your Distribution Network</span>
            </h1>
            <p className="text-subhead mb-8 text-white/90 max-w-3xl mx-auto">
              Strengthen your dealer relationships and boost sales with flexible financing solutions. 
              Enable your network partners to scale their business with quick, reliable credit access.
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
                Why Choose Our Dealer Financing?
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-3xl mx-auto">
                Transform your dealer network with financing solutions designed for rapid business growth and sustainable partnerships.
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

        {/* Features Section */}
        <section className="py-20 bg-neutral-lightGrey">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-headline text-neutral-charcoal mb-6">
                  Comprehensive Financing Features
                </h2>
                <p className="text-body-large text-neutral-slateGrey mb-8">
                  Our dealer financing solutions come with industry-leading features designed 
                  to maximize your network's potential while minimizing operational complexity.
                </p>
                
                <ul className="space-y-4">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start space-x-3">
                      <CheckCircle className="h-6 w-6 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-neutral-slateGrey">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-8">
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
              
              <div className="bg-card p-8 rounded-2xl shadow-elevated">
                <div className="text-center">
                  <Banknote className="h-16 w-16 text-secondary-teal mx-auto mb-6" />
                  <h3 className="text-2xl font-semibold text-neutral-charcoal mb-4">
                    Credit Facilities Available
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-4 bg-gradient-subtle rounded-lg">
                      <div className="text-2xl font-bold text-primary-blue">₹5L+</div>
                      <div className="text-sm text-neutral-slateGrey">Minimum Limit</div>
                    </div>
                    <div className="p-4 bg-gradient-subtle rounded-lg">
                      <div className="text-2xl font-bold text-primary-blue">₹50Cr</div>
                      <div className="text-sm text-neutral-slateGrey">Maximum Limit</div>
                    </div>
                    <div className="p-4 bg-gradient-subtle rounded-lg">
                      <div className="text-2xl font-bold text-secondary-teal">12%</div>
                      <div className="text-sm text-neutral-slateGrey">Starting Rate</div>
                    </div>
                    <div className="p-4 bg-gradient-subtle rounded-lg">
                      <div className="text-2xl font-bold text-secondary-teal">48hr</div>
                      <div className="text-sm text-neutral-slateGrey">Approval Time</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-headline text-neutral-charcoal mb-4">
                Success Stories Across Industries
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-3xl mx-auto">
                See how our dealer financing solutions have transformed businesses across various sectors.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {useCases.map((useCase) => (
                <div key={useCase.industry} className="p-8 bg-gradient-subtle rounded-xl border border-border hover:shadow-elevated transition-shadow">
                  <h3 className="text-xl font-semibold text-primary-blue mb-3">
                    {useCase.industry}
                  </h3>
                  <p className="text-neutral-slateGrey mb-4">
                    {useCase.scenario}
                  </p>
                  <div className="bg-success/10 text-success p-3 rounded-lg">
                    <strong>Impact:</strong> {useCase.impact}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-primary">
          <div className="container text-center text-white">
            <h2 className="text-headline mb-6">
              Ready to Empower Your Dealer Network?
            </h2>
            <p className="text-subhead mb-8 text-white/90 max-w-2xl mx-auto">
              Join 500+ companies who have transformed their dealer relationships with our financing solutions.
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

        {/* Compliance Section */}
        <section className="py-12 bg-neutral-lightGrey">
          <div className="container">
            <div className="bg-white p-6 rounded-lg border border-border">
              <p className="text-sm text-neutral-slateGrey leading-relaxed">
                <strong className="text-neutral-charcoal">Important:</strong> All dealer financing solutions are provided through our RBI-regulated NBFC and bank partners. 
                Credit approvals, interest rates, and loan limits are subject to comprehensive credit assessment, KYC verification, and documentation requirements. 
                Credflow Capital acts as a facilitation platform and is not a direct lender. Interest rates and terms mentioned are indicative and may vary based on credit profile and market conditions.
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

export default DealerFinancing;