import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, Building2, PiggyBank, Calculator, Shield, TrendingUp } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TalkToExpertForm from '@/components/TalkToExpertForm';

const AssetLeasing = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);
  const benefits = [
    {
      icon: PiggyBank,
      title: 'Preserve Capital',
      description: 'Acquire essential business assets without depleting your cash reserves or working capital.'
    },
    {
      icon: Calculator,
      title: 'Tax Benefits',
      description: 'Enjoy significant tax advantages with lease rentals being 100% deductible as business expenses.'
    },
    {
      icon: TrendingUp,
      title: 'Flexible Terms',
      description: 'Customizable lease periods from 12 to 84 months with option to purchase at lease end.'
    },
    {
      icon: Shield,
      title: 'Risk Protection',
      description: 'Built-in insurance coverage and maintenance options to protect your business operations.'
    }
  ];

  const assetTypes = [
    {
      category: 'Manufacturing Equipment',
      assets: ['CNC Machines', 'Production Lines', 'Industrial Tools', 'Quality Testing Equipment'],
      financing: '₹10L - ₹50Cr'
    },
    {
      category: 'IT & Technology',
      assets: ['Servers & Hardware', 'Software Licenses', 'Networking Equipment', 'Security Systems'],
      financing: '₹5L - ₹20Cr'
    },
    {
      category: 'Commercial Vehicles',
      assets: ['Trucks & Trailers', 'Construction Equipment', 'Material Handling', 'Fleet Vehicles'],
      financing: '₹3L - ₹25Cr'
    },
    {
      category: 'Office Infrastructure',
      assets: ['Furniture & Fixtures', 'Audio-Visual Systems', 'HVAC Systems', 'Office Equipment'],
      financing: '₹2L - ₹10Cr'
    }
  ];

  const comparison = [
    {
      aspect: 'Initial Investment',
      traditional: 'High upfront capital required',
      leasing: 'Minimal initial payment'
    },
    {
      aspect: 'Cash Flow Impact',
      traditional: 'Major cash outflow',
      leasing: 'Predictable monthly payments'
    },
    {
      aspect: 'Tax Treatment',
      traditional: 'Depreciation over asset life',
      leasing: '100% rental deduction'
    },
    {
      aspect: 'Technology Updates',
      traditional: 'Stuck with outdated equipment',
      leasing: 'Regular upgrade options'
    },
    {
      aspect: 'Maintenance',
      traditional: 'Owner responsibility',
      leasing: 'Often included in lease'
    }
  ];

  const process = [
    'Asset Selection & Quotation',
    'Lease Application & Documentation',
    'Credit Assessment & Approval',
    'Asset Purchase & Delivery',
    'Lease Agreement Execution',
    'Asset Handover & Operations'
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
              Asset Leasing Solutions
              <span className="block text-secondary-teal">Acquire Without the Capital Strain</span>
            </h1>
            <p className="text-subhead mb-8 text-white/90 max-w-3xl mx-auto">
              Get the equipment you need without the upfront investment. Our asset leasing solutions help you 
              preserve working capital while accessing the latest technology and equipment for business growth.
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
                Why Choose Asset Leasing?
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-3xl mx-auto">
                Smart businesses choose leasing to optimize cash flow, reduce tax burden, and maintain operational flexibility.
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

        {/* Asset Types Section */}
        <section className="py-20 bg-neutral-lightGrey">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-headline text-neutral-charcoal mb-4">
                Assets We Finance
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-2xl mx-auto">
                From manufacturing equipment to IT infrastructure - we finance a wide range of business assets.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {assetTypes.map((type) => (
                <div key={type.category} className="bg-card p-8 rounded-xl shadow-card hover:shadow-elevated transition-shadow">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <Building2 className="h-12 w-12 text-secondary-teal mb-4" />
                      <h3 className="text-xl font-semibold text-neutral-charcoal mb-2">
                        {type.category}
                      </h3>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-neutral-slateGrey">Financing Range</div>
                      <div className="text-lg font-semibold text-primary-blue">{type.financing}</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {type.assets.map((asset) => (
                      <div key={asset} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                        <span className="text-sm text-neutral-slateGrey">{asset}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-headline text-neutral-charcoal mb-4">
                Leasing vs. Traditional Purchase
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-2xl mx-auto">
                See how asset leasing provides superior financial flexibility compared to outright purchase.
              </p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full bg-card rounded-xl shadow-card overflow-hidden">
                <thead className="bg-gradient-secondary text-white">
                  <tr>
                    <th className="text-left p-6 font-semibold">Aspect</th>
                    <th className="text-left p-6 font-semibold">Traditional Purchase</th>
                    <th className="text-left p-6 font-semibold">Asset Leasing</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((item, index) => (
                    <tr key={item.aspect} className={index % 2 === 0 ? 'bg-neutral-lightGrey/50' : 'bg-card'}>
                      <td className="p-6 font-medium text-neutral-charcoal">{item.aspect}</td>
                      <td className="p-6 text-neutral-slateGrey">{item.traditional}</td>
                      <td className="p-6 text-success font-medium">{item.leasing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-neutral-lightGrey">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-headline text-neutral-charcoal mb-4">
                Simple Leasing Process
              </h2>
              <p className="text-body-large text-neutral-slateGrey max-w-2xl mx-auto">
                From asset selection to delivery - our streamlined process gets you operational quickly.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {process.map((step, index) => (
                <div key={step} className="text-center">
                  <div className="relative">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-secondary rounded-full text-white font-bold text-xl mb-4">
                      {index + 1}
                    </div>
                    {index < process.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-secondary-teal to-transparent transform translate-x-2"></div>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-charcoal mb-2">
                    {step}
                  </h3>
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
                Ready to Lease Your Next Asset?
              </h2>
              <p className="text-subhead text-white/90 mb-8">
                Preserve your capital and accelerate growth with our flexible asset leasing solutions.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/10 p-6 rounded-lg">
                  <div className="text-2xl font-bold text-secondary-teal mb-2">₹2L+</div>
                  <div className="text-sm text-white/80">Minimum Asset Value</div>
                </div>
                <div className="bg-white/10 p-6 rounded-lg">
                  <div className="text-2xl font-bold text-secondary-teal mb-2">84</div>
                  <div className="text-sm text-white/80">Max Lease Period (Months)</div>
                </div>
                <div className="bg-white/10 p-6 rounded-lg">
                  <div className="text-2xl font-bold text-secondary-teal mb-2">100%</div>
                  <div className="text-sm text-white/80">Tax Deductible Rentals</div>
                </div>
              </div>
              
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
          </div>
        </section>

        {/* Compliance Section */}
        <section className="py-12 bg-card">
          <div className="container">
            <div className="bg-neutral-lightGrey p-6 rounded-lg border border-border">
              <p className="text-sm text-neutral-slateGrey leading-relaxed">
                <strong className="text-neutral-charcoal">Asset Leasing Disclaimer:</strong> All asset leasing facilities are provided through our network of RBI-regulated NBFC and leasing partners. 
                Lease approvals, interest rates, and terms are subject to credit evaluation, asset verification, and documentation requirements. 
                Tax benefits are subject to prevailing tax laws and individual circumstances - please consult your tax advisor. 
                Credflow Capital is a facilitation platform connecting businesses with leasing providers and does not directly provide leasing services.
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

export default AssetLeasing;