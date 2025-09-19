import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, TrendingUp, Shield, CheckCircle, FileText, Search } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TalkToExpertForm from '../components/TalkToExpertForm';

const LendersPartners = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);

  const partnerCategories = [
    {
      title: 'NBFCs',
      partners: ['Aditya Birla Capital', 'Ugro Capital', 'Northern Arc', 'Vivriti Capital'],
      icon: TrendingUp
    },
    {
      title: 'Banks & Financial Institutions',
      partners: ['Shriram Finance', 'Trillion Finance'],
      icon: Shield
    }
  ];

  const onboardingSteps = [
    {
      icon: FileText,
      title: 'Initial Assessment',
      description: 'Share your lending criteria, risk appetite, and target segments'
    },
    {
      icon: Search,
      title: 'Integration Setup',
      description: 'Technical integration with our platform for seamless operations'
    },
    {
      icon: Users,
      title: 'Go Live',
      description: 'Start receiving qualified loan applications from our ecosystem'
    }
  ];

  const benefits = [
    'Access to pre-qualified SME borrowers',
    'Reduced customer acquisition costs',
    'Enhanced risk assessment through data',
    'Streamlined loan processing',
    'Regulatory compliance support',
    'Technology-enabled monitoring'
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
              Partner with India's Leading
              <span className="block text-secondary-teal">SME Finance Platform</span>
            </h1>
            
            <p className="text-lg md:text-xl lg:text-subhead mb-8 text-white/90 max-w-3xl mx-auto">
              Join our network of trusted lending partners and access qualified SME borrowers 
              across India's growing supply chain ecosystem.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                variant="secondary" 
                size="lg" 
                className="shadow-cta"
                onClick={() => setIsExpertFormOpen(true)}
              >
                Become a Partner
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Categories */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-headline font-semibold text-neutral-charcoal mb-4">
              Our Lending Partners
            </h2>
            <p className="text-lg text-neutral-slateGrey max-w-2xl mx-auto">
              Partnering with India's most trusted financial institutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {partnerCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div key={index} className="p-8 bg-card rounded-xl border border-border shadow-card">
                  <div className="inline-flex p-3 bg-gradient-secondary rounded-lg mb-6">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-charcoal mb-4">
                    {category.title}
                  </h3>
                  <div className="space-y-2">
                    {category.partners.map((partner, partnerIndex) => (
                      <div key={partnerIndex} className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-success mr-3" />
                        <span className="text-neutral-slateGrey">{partner}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Onboarding Process */}
      <section className="py-16 md:py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-headline font-semibold text-neutral-charcoal mb-4">
              Partnership Onboarding
            </h2>
            <p className="text-lg text-neutral-slateGrey max-w-2xl mx-auto">
              Simple steps to join our lending partner network
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {onboardingSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="inline-flex p-4 bg-gradient-secondary rounded-xl mb-6">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-charcoal mb-4">
                      {step.title}
                    </h3>
                    <p className="text-neutral-slateGrey leading-relaxed">
                      {step.description}
                    </p>
                    {index < onboardingSteps.length - 1 && (
                      <div className="hidden md:block absolute top-8 -right-4 w-8 h-0.5 bg-secondary-teal"></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl lg:text-headline font-semibold text-neutral-charcoal mb-4">
                Why Partner with Credflow Capital
              </h2>
              <p className="text-lg text-neutral-slateGrey">
                Benefits of joining our lending partner ecosystem
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center p-6 bg-card rounded-lg border border-border">
                  <CheckCircle className="h-6 w-6 text-success mr-4 flex-shrink-0" />
                  <span className="text-neutral-charcoal font-medium">{benefit}</span>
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
              Ready to Partner with Us?
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Join our growing network of lending partners and expand your SME lending portfolio
            </p>
            <Button 
              variant="secondary" 
              size="lg" 
              className="shadow-cta"
              onClick={() => setIsExpertFormOpen(true)}
            >
              Become a Partner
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

export default LendersPartners;