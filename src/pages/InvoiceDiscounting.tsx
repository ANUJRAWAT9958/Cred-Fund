import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, FileText, Zap, DollarSign, Clock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TalkToExpertForm from '@/components/TalkToExpertForm';

const InvoiceDiscounting = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);
  const benefits = [
    {
      icon: Zap,
      title: 'Instant Liquidity',
      description: 'Convert your invoices to cash within 24 hours and maintain healthy cash flow for operations.'
    },
    {
      icon: DollarSign,
      title: 'No Collateral Required',
      description: 'Unsecured financing against your invoices without any additional security or guarantees.'
    },
    {
      icon: Clock,
      title: '90-Day Credit Cycles',
      description: 'Bridge the gap between invoice generation and payment collection seamlessly.'
    },
    {
      icon: FileText,
      title: 'Digital Process',
      description: 'Fully automated invoice verification and discounting through our digital platform.'
    }
  ];

  const eligibility = [
    'Annual turnover of ₹1 Crore or above',
    'Minimum 2 years of business operations',
    'Clean credit history and GST compliance',
    'Verifiable purchase invoices from reputable buyers',
    'Banking relationship with recognized institutions'
  ];

  const process = [
    {
      step: 1,
      title: 'Upload Invoices',
      description: 'Submit your purchase invoices through our secure digital platform',
      time: '5 minutes'
    },
    {
      step: 2,
      title: 'Verification',
      description: 'Automated verification of invoice authenticity and buyer credibility',
      time: '2-4 hours'
    },
    {
      step: 3,
      title: 'Approval',
      description: 'Credit evaluation and discount rate determination',
      time: '12-24 hours'
    },
    {
      step: 4,
      title: 'Disbursement',
      description: 'Funds transferred directly to your business account',
      time: '1 hour'
    }
  ];

  const features = [
    'Invoice amounts from ₹1 Lakh to ₹10 Crores',
    'Competitive discount rates from 14% per annum',
    'No processing fees for the first transaction',
    'Multi-buyer invoice portfolio management',
    'Real-time tracking and status updates',
    'Flexible repayment linked to collection cycles'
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
              Purchase Invoice Discounting
              <span className="block text-secondary-teal">Unlock Cash from Your Invoices</span>
            </h1>
            <p className="text-subhead mb-8 text-white/90 max-w-3xl mx-auto">
              Transform your outstanding invoices into immediate working capital. Get instant liquidity against 
              your purchase invoices without waiting for payment cycles or pledging collateral.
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
                Why Choose Invoice Discounting?
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-3xl mx-auto">
                Break free from cash flow constraints and fuel your business growth with immediate access to working capital.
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

        {/* Process Section */}
        <section className="py-20 bg-neutral-lightGrey">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-headline text-neutral-charcoal mb-4">
                Simple 4-Step Process
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-2xl mx-auto">
                From invoice upload to fund disbursement - get your money in just 24-48 hours.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((item, index) => (
                <div key={item.step} className="text-center relative">
                  {/* Connector Line */}
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-secondary-teal to-transparent transform translate-x-2"></div>
                  )}
                  
                  {/* Step Card */}
                  <div className="bg-card p-6 rounded-xl shadow-card hover:shadow-elevated transition-shadow">
                    <div className="relative z-10 inline-flex items-center justify-center w-16 h-16 bg-gradient-secondary rounded-full text-white font-bold text-xl mb-4">
                      {item.step}
                    </div>
                    
                    <h3 className="text-lg font-semibold text-neutral-charcoal mb-3">
                      {item.title}
                    </h3>
                    <p className="text-neutral-slateGrey text-sm mb-3">
                      {item.description}
                    </p>
                    <div className="text-xs bg-secondary-teal/10 text-secondary-teal px-3 py-1 rounded-full inline-block">
                      {item.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features & Eligibility Section */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Features */}
              <div>
                <h2 className="text-headline text-neutral-charcoal mb-6">
                  Key Features
                </h2>
                <p className="text-body-large text-neutral-slateGrey mb-8">
                  Our invoice discounting solution offers competitive terms and flexible options 
                  to meet your unique business requirements.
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
              
              {/* Eligibility */}
              <div className="bg-gradient-subtle p-8 rounded-2xl">
                <h3 className="text-2xl font-semibold text-neutral-charcoal mb-6">
                  Eligibility Criteria
                </h3>
                <p className="text-neutral-slateGrey mb-6">
                  Check if your business qualifies for our invoice discounting facility:
                </p>
                
                <ul className="space-y-4 mb-8">
                  {eligibility.map((criteria) => (
                    <li key={criteria} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-neutral-slateGrey text-sm">{criteria}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="bg-card p-6 rounded-lg border border-border">
                  <div className="text-center">
                    <FileText className="h-12 w-12 text-secondary-teal mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-neutral-charcoal mb-2">
                      Quick Eligibility Check
                    </h4>
                    <p className="text-sm text-neutral-slateGrey mb-4">
                      Get instant pre-approval status in under 60 seconds
                    </p>
                    <Button 
                      variant="secondary" 
                      className="w-full"
                      onClick={() => setIsExpertFormOpen(true)}
                    >
                      Talk to Expert
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Calculator Section */}
        <section className="py-20 bg-primary-blue text-white">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-headline mb-6">
                Calculate Your Savings
              </h2>
              <p className="text-subhead text-white/90 max-w-2xl mx-auto mb-8">
                See how much you can save on working capital costs with our competitive rates.
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="bg-white/10 p-8 rounded-xl">
                  <div className="text-3xl font-bold text-secondary-teal mb-2">14%</div>
                  <div className="text-white/80">Starting Rate Per Annum</div>
                </div>
                <div className="bg-white/10 p-8 rounded-xl">
                  <div className="text-3xl font-bold text-secondary-teal mb-2">₹10Cr</div>
                  <div className="text-white/80">Maximum Invoice Value</div>
                </div>
                <div className="bg-white/10 p-8 rounded-xl">
                  <div className="text-3xl font-bold text-secondary-teal mb-2">24hrs</div>
                  <div className="text-white/80">Disbursement Time</div>
                </div>
              </div>
              
              <div className="text-center mt-8">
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

        {/* Compliance Section */}
        <section className="py-12 bg-neutral-lightGrey">
          <div className="container">
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-sm text-neutral-slateGrey leading-relaxed">
                <strong className="text-neutral-charcoal">Important Disclosure:</strong> Invoice discounting facilities are provided through our network of RBI-regulated NBFC and banking partners. 
                Discount rates, processing fees, and facility limits are subject to invoice verification, buyer credibility assessment, and credit evaluation. 
                Credflow Capital facilitates the connection between businesses and lenders and does not provide direct financing. 
                All rates mentioned are indicative and subject to change based on market conditions and individual credit profiles.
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

export default InvoiceDiscounting;