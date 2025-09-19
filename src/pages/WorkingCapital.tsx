import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, TrendingUp, Clock, Repeat, DollarSign, BarChart3, Calendar } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TalkToExpertForm from '@/components/TalkToExpertForm';

const WorkingCapital = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);
  const benefits = [
    {
      icon: TrendingUp,
      title: 'Seasonal Financing',
      description: 'Bridge seasonal cash flow gaps and maintain operations during lean periods with flexible credit.'
    },
    {
      icon: Clock,
      title: 'Quick Disbursement',
      description: 'Access funds within 24-48 hours to address immediate working capital requirements.'
    },
    {
      icon: Repeat,
      title: 'Revolving Facility',
      description: 'Draw and repay funds as needed with our revolving working capital credit line facility.'
    },
    {
      icon: DollarSign,
      title: 'Competitive Rates',
      description: 'Benefit from market-competitive interest rates starting from 12% per annum.'
    }
  ];

  const useCases = [
    {
      scenario: 'Inventory Management',
      description: 'Stock up for peak season demand without straining cash flow',
      industries: ['Retail', 'FMCG', 'Textiles', 'Auto Parts']
    },
    {
      scenario: 'Operational Expenses',
      description: 'Cover payroll, rent, utilities, and other recurring business expenses',
      industries: ['Services', 'Manufacturing', 'Healthcare', 'Education']
    },
    {
      scenario: 'Order Fulfillment',
      description: 'Finance raw material purchases for large order execution',
      industries: ['Manufacturing', 'Export', 'Construction', 'Packaging']
    },
    {
      scenario: 'Business Expansion',
      description: 'Fund new location setup or market expansion activities',
      industries: ['Franchises', 'Retail', 'F&B', 'Logistics']
    }
  ];

  const features = [
    'Credit limits from ₹10 Lakhs to ₹25 Crores',
    'Flexible repayment tenure: 6 to 24 months',
    'Minimal collateral requirements',
    'Interest charged only on utilized amount',
    'Top-up facility available on existing limits',
    'Digital application and approval process'
  ];

  const eligibility = [
    'Minimum 2 years of business operations',
    'Annual turnover of ₹50 Lakhs or above',
    'Positive cash flow for last 12 months',
    'Clean credit history and CIBIL score',
    'GST registration and ITR filing compliance'
  ];

  const documents = [
    {
      category: 'Business Documents',
      items: ['GST Registration Certificate', 'Business Registration Proof', 'MOA & AOA (for companies)', 'Partnership Deed (for partnerships)']
    },
    {
      category: 'Financial Documents',
      items: ['Last 3 years ITR & Financials', '12 months Bank Statements', 'GST Returns (last 12 months)', 'Current Ratio Analysis']
    },
    {
      category: 'KYC Documents',
      items: ['Directors/Partners KYC', 'Address Proof', 'Identity Proof', 'Passport Size Photographs']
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
              Working Capital Demand Loans
              <span className="block text-secondary-teal">Fuel Daily Operations & Growth</span>
            </h1>
            <p className="text-subhead mb-8 text-white/90 max-w-3xl mx-auto">
              Keep your business running smoothly with flexible working capital solutions. Address seasonal demands, 
              operational expenses, and growth opportunities without cash flow constraints.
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
                Why Choose Our Working Capital Loans?
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-3xl mx-auto">
                Designed for businesses that need flexible financing to manage cash flow cycles and operational demands.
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

        {/* Use Cases Section */}
        <section className="py-20 bg-neutral-lightGrey">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-headline text-neutral-charcoal mb-4">
                Common Use Cases
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-2xl mx-auto">
                Working capital loans can address various business needs across different industries and situations.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {useCases.map((useCase) => (
                <div key={useCase.scenario} className="bg-card p-8 rounded-xl shadow-card hover:shadow-elevated transition-shadow">
                  <BarChart3 className="h-12 w-12 text-secondary-teal mb-6" />
                  <h3 className="text-xl font-semibold text-neutral-charcoal mb-3">
                    {useCase.scenario}
                  </h3>
                  <p className="text-neutral-slateGrey mb-6">
                    {useCase.description}
                  </p>
                  
                  <div>
                    <div className="text-sm font-medium text-neutral-charcoal mb-2">Ideal for:</div>
                    <div className="flex flex-wrap gap-2">
                      {useCase.industries.map((industry) => (
                        <span
                          key={industry}
                          className="px-3 py-1 bg-secondary-teal/10 text-secondary-teal text-xs rounded-full"
                        >
                          {industry}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features & Eligibility */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Features */}
              <div>
                <h2 className="text-headline text-neutral-charcoal mb-6">
                  Loan Features & Benefits
                </h2>
                <p className="text-body-large text-neutral-slateGrey mb-8">
                  Our working capital demand loans come with flexible terms and competitive rates 
                  designed to meet your business cash flow requirements.
                </p>
                
                <ul className="space-y-4">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start space-x-3">
                      <CheckCircle className="h-6 w-6 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-neutral-slateGrey">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-8 p-6 bg-gradient-subtle rounded-lg">
                  <div className="flex items-center space-x-4">
                    <Calendar className="h-8 w-8 text-secondary-teal" />
                    <div>
                      <h4 className="font-semibold text-neutral-charcoal">Quick Processing</h4>
                      <p className="text-sm text-neutral-slateGrey">Applications processed within 5-7 working days</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Eligibility */}
              <div>
                <h2 className="text-headline text-neutral-charcoal mb-6">
                  Eligibility Criteria
                </h2>
                <p className="text-body-large text-neutral-slateGrey mb-8">
                  Check if your business meets our working capital loan eligibility requirements.
                </p>
                
                <ul className="space-y-4 mb-8">
                  {eligibility.map((criteria) => (
                    <li key={criteria} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-neutral-slateGrey">{criteria}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="bg-primary-blue/5 p-6 rounded-lg border border-primary-blue/20">
                  <h4 className="text-lg font-semibold text-neutral-charcoal mb-4">
                    Loan Terms Overview
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-neutral-slateGrey">Loan Amount</div>
                      <div className="text-lg font-semibold text-primary-blue">₹10L - ₹25Cr</div>
                    </div>
                    <div>
                      <div className="text-sm text-neutral-slateGrey">Interest Rate</div>
                      <div className="text-lg font-semibold text-primary-blue">From 12% p.a.</div>
                    </div>
                    <div>
                      <div className="text-sm text-neutral-slateGrey">Tenure</div>
                      <div className="text-lg font-semibold text-primary-blue">6-24 Months</div>
                    </div>
                    <div>
                      <div className="text-sm text-neutral-slateGrey">Processing</div>
                      <div className="text-lg font-semibold text-primary-blue">5-7 Days</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Documentation Section */}
        <section className="py-20 bg-neutral-lightGrey">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-headline text-neutral-charcoal mb-4">
                Required Documentation
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-2xl mx-auto">
                Prepare these documents for a smooth and quick loan application process.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {documents.map((docCategory) => (
                <div key={docCategory.category} className="bg-card p-8 rounded-xl shadow-card">
                  <h3 className="text-xl font-semibold text-neutral-charcoal mb-6">
                    {docCategory.category}
                  </h3>
                  <ul className="space-y-3">
                    {docCategory.items.map((item) => (
                      <li key={item} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-neutral-slateGrey">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-primary text-white">
          <div className="container text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-headline mb-6">
                Need Working Capital Today?
              </h2>
              <p className="text-subhead text-white/90 mb-8">
                Don't let cash flow challenges slow down your business growth. Get the working capital you need.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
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
              
              <p className="text-sm text-white/70">
                ✓ Quick approval in 5-7 days &nbsp;&nbsp;&nbsp; ✓ Competitive interest rates &nbsp;&nbsp;&nbsp; ✓ Flexible repayment options
              </p>
            </div>
          </div>
        </section>

        {/* Compliance Section */}
        <section className="py-12 bg-card">
          <div className="container">
            <div className="bg-neutral-lightGrey p-6 rounded-lg border border-border">
              <p className="text-sm text-neutral-slateGrey leading-relaxed">
                <strong className="text-neutral-charcoal">Working Capital Loan Disclaimer:</strong> All working capital demand loans are provided through our network of RBI-regulated NBFC and banking partners. 
                Loan approvals, interest rates, and terms are subject to comprehensive credit assessment, financial evaluation, and documentation verification. 
                Processing fees, if applicable, will be communicated upfront. Credflow Capital facilitates loan connections and does not provide direct lending services. 
                Interest rates mentioned are indicative and may vary based on credit profile and prevailing market conditions.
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

export default WorkingCapital;