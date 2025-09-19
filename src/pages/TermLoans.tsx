import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, Building, Zap, Target, Shield, TrendingUp, Banknote } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TalkToExpertForm from '@/components/TalkToExpertForm';

const TermLoans = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);
  const benefits = [
    {
      icon: Building,
      title: 'Business Expansion',
      description: 'Fund new facilities, market expansion, or capacity enhancement with structured term financing.'
    },
    {
      icon: Zap,
      title: 'Equipment Purchase',
      description: 'Acquire machinery, technology, or infrastructure assets to boost operational efficiency.'
    },
    {
      icon: Target,
      title: 'Strategic Investments',
      description: 'Finance acquisitions, joint ventures, or other strategic business investments.'
    },
    {
      icon: Shield,
      title: 'Fixed Rates Available',
      description: 'Choose from fixed or floating interest rate options for predictable financial planning.'
    }
  ];

  const loanTypes = [
    {
      type: 'Equipment Term Loan',
      purpose: 'Machinery & Equipment Purchase',
      amount: '₹25L - ₹50Cr',
      tenure: '3-7 Years',
      rate: '11.5% onwards',
      features: ['Asset-backed security', 'Competitive rates', 'Flexible repayment']
    },
    {
      type: 'Project Finance',
      purpose: 'Infrastructure & Expansion Projects',
      amount: '₹1Cr - ₹100Cr',
      tenure: '5-15 Years',
      rate: '12% onwards',
      features: ['Long-term financing', 'Milestone-based disbursal', 'Professional project evaluation']
    },
    {
      type: 'Growth Capital',
      purpose: 'Business Expansion & Diversification',
      amount: '₹50L - ₹25Cr',
      tenure: '2-8 Years',
      rate: '12.5% onwards',
      features: ['Flexible collateral options', 'Quick processing', 'Growth-oriented structures']
    }
  ];

  const useCases = [
    {
      sector: 'Manufacturing',
      scenarios: ['Production line expansion', 'Technology upgrades', 'Capacity enhancement', 'Quality certifications'],
      impact: 'Increased production capacity by 40-60%'
    },
    {
      sector: 'Healthcare',
      scenarios: ['Hospital expansion', 'Medical equipment', 'New specialty centers', 'Diagnostic facilities'],
      impact: 'Enhanced patient capacity and service quality'
    },
    {
      sector: 'Education',
      scenarios: ['Campus development', 'Laboratory setup', 'IT infrastructure', 'Hostel construction'],
      impact: 'Improved student enrollment and facilities'
    },
    {
      sector: 'Retail & F&B',
      scenarios: ['Store expansion', 'Outlet setup', 'Franchise development', 'Supply chain infrastructure'],
      impact: 'Geographic expansion and revenue growth'
    }
  ];

  const process = [
    {
      step: 'Initial Consultation',
      description: 'Discuss your expansion plans and financing requirements',
      duration: 'Day 1'
    },
    {
      step: 'Application Submission',
      description: 'Complete application with business plans and financial documents',
      duration: 'Day 2-3'
    },
    {
      step: 'Due Diligence',
      description: 'Credit assessment, project evaluation, and risk analysis',
      duration: 'Day 4-10'
    },
    {
      step: 'Approval & Documentation',
      description: 'Loan sanction and legal documentation process',
      duration: 'Day 11-15'
    },
    {
      step: 'Disbursement',
      description: 'Fund release as per agreed milestone schedule',
      duration: 'Day 16+'
    }
  ];

  const eligibility = [
    'Minimum 3 years of profitable business operations',
    'Annual turnover of ₹2 Crores or above',
    'Strong financial track record and credit history',
    'Viable business plan for loan utilization',
    'Adequate promoter contribution (minimum 25%)',
    'Compliance with regulatory requirements'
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
              Term Loans for Business Growth
              <span className="block text-secondary-teal">Long-term Capital for Big Dreams</span>
            </h1>
            <p className="text-subhead mb-8 text-white/90 max-w-3xl mx-auto">
              Fuel your expansion plans with structured term financing. Whether it's equipment purchase, 
              facility expansion, or strategic investments - we provide the capital you need for sustainable growth.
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
                Why Choose Term Loans for Growth?
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-3xl mx-auto">
                Structured long-term financing that aligns with your business growth trajectory and cash flow patterns.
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

        {/* Loan Types Section */}
        <section className="py-20 bg-neutral-lightGrey">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-headline text-neutral-charcoal mb-4">
                Term Loan Solutions
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-2xl mx-auto">
                Choose from various term loan options designed for different business needs and growth stages.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {loanTypes.map((loan) => (
                <div key={loan.type} className="bg-card p-8 rounded-xl shadow-card hover:shadow-elevated transition-shadow">
                  <div className="mb-6">
                    <Banknote className="h-12 w-12 text-secondary-teal mb-4" />
                    <h3 className="text-xl font-semibold text-neutral-charcoal mb-2">
                      {loan.type}
                    </h3>
                    <p className="text-neutral-slateGrey text-sm">
                      {loan.purpose}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <div className="text-xs text-neutral-slateGrey">Loan Amount</div>
                      <div className="text-sm font-semibold text-primary-blue">{loan.amount}</div>
                    </div>
                    <div>
                      <div className="text-xs text-neutral-slateGrey">Tenure</div>
                      <div className="text-sm font-semibold text-primary-blue">{loan.tenure}</div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-xs text-neutral-slateGrey">Interest Rate</div>
                      <div className="text-lg font-bold text-secondary-teal">{loan.rate}</div>
                    </div>
                  </div>
                  
                  <ul className="space-y-2">
                    {loan.features.map((feature) => (
                      <li key={feature} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                        <span className="text-sm text-neutral-slateGrey">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-headline text-neutral-charcoal mb-4">
                Sector-wise Applications
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-2xl mx-auto">
                See how businesses across different sectors leverage term loans for growth and expansion.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {useCases.map((useCase) => (
                <div key={useCase.sector} className="bg-gradient-subtle p-8 rounded-xl border border-border">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <TrendingUp className="h-8 w-8 text-secondary-teal mb-3" />
                      <h3 className="text-xl font-semibold text-neutral-charcoal">
                        {useCase.sector}
                      </h3>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-neutral-charcoal mb-3">Common Applications:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {useCase.scenarios.map((scenario) => (
                        <div key={scenario} className="text-sm text-neutral-slateGrey">
                          • {scenario}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-success/10 text-success p-3 rounded-lg">
                    <strong className="text-sm">Typical Impact:</strong> {useCase.impact}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-neutral-lightGrey">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-headline text-neutral-charcoal mb-4">
                Loan Application Process
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-2xl mx-auto">
                Our systematic approach ensures thorough evaluation and timely processing of your term loan application.
              </p>
            </div>
            
            <div className="space-y-8">
              {process.map((item, index) => (
                <div key={item.step} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-secondary rounded-full flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="bg-card p-6 rounded-lg shadow-card">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-semibold text-neutral-charcoal">
                          {item.step}
                        </h3>
                        <span className="text-sm font-medium text-secondary-teal bg-secondary-teal/10 px-3 py-1 rounded-full">
                          {item.duration}
                        </span>
                      </div>
                      <p className="text-neutral-slateGrey">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Eligibility Section */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-headline text-neutral-charcoal mb-6">
                  Eligibility Requirements
                </h2>
                <p className="text-body-large text-neutral-slateGrey mb-8">
                  Ensure your business meets these criteria for term loan eligibility and faster processing.
                </p>
                
                <ul className="space-y-4">
                  {eligibility.map((criteria) => (
                    <li key={criteria} className="flex items-start space-x-3">
                      <CheckCircle className="h-6 w-6 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-neutral-slateGrey">{criteria}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="space-y-6">
                <div className="bg-gradient-primary p-8 rounded-xl text-white">
                  <h3 className="text-2xl font-semibold mb-6">Term Loan Highlights</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-3xl font-bold text-secondary-teal">₹25L</div>
                      <div className="text-sm text-white/80">Minimum Amount</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-secondary-teal">₹100Cr</div>
                      <div className="text-sm text-white/80">Maximum Amount</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-secondary-teal">11.5%</div>
                      <div className="text-sm text-white/80">Starting Rate</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-secondary-teal">15 Yrs</div>
                      <div className="text-sm text-white/80">Max Tenure</div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-subtle p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-neutral-charcoal mb-3">
                    Ready to Apply?
                  </h4>
                  <p className="text-neutral-slateGrey mb-4">
                    Get pre-approved in 48 hours with our digital application process.
                  </p>
                  <Button 
                    variant="primary" 
                    className="w-full"
                    onClick={() => setIsExpertFormOpen(true)}
                  >
                    Talk to Expert
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-secondary text-white">
          <div className="container text-center">
            <h2 className="text-headline mb-6">
              Transform Your Business Vision into Reality
            </h2>
            <p className="text-subhead text-white/90 mb-8 max-w-2xl mx-auto">
              Get the long-term capital you need to build, expand, and scale your business to new heights.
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
        <section className="py-12 bg-card">
          <div className="container">
            <div className="bg-neutral-lightGrey p-6 rounded-lg border border-border">
              <p className="text-sm text-neutral-slateGrey leading-relaxed">
                <strong className="text-neutral-charcoal">Term Loan Disclaimer:</strong> All term loans are facilitated through our network of RBI-regulated NBFC and banking partners. 
                Loan approvals, interest rates, processing fees, and terms are subject to detailed credit evaluation, project viability assessment, and comprehensive documentation. 
                Collateral requirements may apply based on loan amount and risk assessment. Credflow Capital acts as a loan facilitation platform and does not provide direct lending services. 
                Interest rates mentioned are indicative and may vary based on credit profile, market conditions, and lender policies.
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

export default TermLoans;