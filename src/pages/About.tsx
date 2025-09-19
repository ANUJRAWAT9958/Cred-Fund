import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TalkToExpertForm from '../components/TalkToExpertForm';
import { Button } from '@/components/ui/button';
import { Target, Users, Shield, Heart } from 'lucide-react';

const About = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);

  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'Democratizing access to credit for SMEs across India through innovative financing solutions'
    },
    {
      icon: Users,
      title: 'Partnership Focus',
      description: 'Building strong relationships with anchors, SMEs, and lending partners for mutual growth'
    },
    {
      icon: Shield,
      title: 'Trust & Compliance',
      description: 'Maintaining highest standards of regulatory compliance and transparent operations'
    },
    {
      icon: Heart,
      title: 'Impact First',
      description: 'Measuring success by the positive impact we create in the business ecosystem'
    }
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
                About Credflow Capital
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white/90">
                Bridging the financing gap for India's growing business ecosystem
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-6">
                  Our Story
                </h2>
              </div>
              
              <div className="prose prose-lg max-w-none text-neutral-slateGrey">
                <p className="text-xl leading-relaxed mb-6">
                  Credflow Capital was founded with a simple yet powerful vision: to make business financing 
                  accessible, transparent, and growth-oriented for India's SME ecosystem.
                </p>
                
                <p className="text-lg leading-relaxed mb-6">
                  We recognized that traditional financing models often left SMEs struggling with lengthy 
                  approval processes, high interest rates, and complex paperwork. Meanwhile, anchor companies 
                  faced challenges in supporting their vendor and dealer networks without straining their 
                  own cash flows.
                </p>
                
                <p className="text-lg leading-relaxed mb-6">
                  Our platform bridges this gap by connecting anchors, SMEs, and trusted lending partners 
                  through innovative supply chain financing solutions. We leverage technology and data to 
                  make credit decisions faster, more accurate, and more inclusive.
                </p>
                
                <p className="text-lg leading-relaxed">
                  Today, we're proud to have facilitated over ₹500 crores in financing, supporting 1000+ 
                  SMEs and 50+ anchor partners across various sectors. Our journey continues as we work 
                  towards our goal of empowering India's business ecosystem with accessible credit.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-20 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-4">
                Our Values
              </h2>
              <p className="text-lg text-neutral-slateGrey max-w-2xl mx-auto">
                The principles that guide everything we do at Credflow Capital
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="inline-flex p-4 bg-gradient-secondary rounded-xl mb-6">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-charcoal mb-3">
                      {value.title}
                    </h3>
                    <p className="text-neutral-slateGrey leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-6">
                Our Vision
              </h2>
              <p className="text-xl text-neutral-slateGrey leading-relaxed mb-8">
                To become India's most trusted platform for supply chain financing, enabling millions 
                of SMEs to access the credit they need to grow their businesses and contribute to 
                India's economic development.
              </p>
              
              <div className="bg-gradient-secondary text-white rounded-2xl p-8 md:p-12">
                <h3 className="text-xl md:text-2xl font-semibold mb-4">
                  Building the Future of Business Financing
                </h3>
                <p className="text-lg text-white/90">
                  Through innovation, partnerships, and unwavering commitment to our customers, 
                  we're creating a more inclusive and efficient financing ecosystem for businesses across India.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-primary-blue text-white">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                Ready to Be Part of Our Journey?
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Whether you're an anchor, SME, or lending partner, let's explore how we can grow together
              </p>
              <Button 
                size="lg" 
                className="bg-[#00BFA6] hover:bg-[#00BFA6]/90"
                onClick={() => setIsExpertFormOpen(true)}
              >
                Talk to Expert
              </Button>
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

export default About;