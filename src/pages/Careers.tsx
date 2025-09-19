import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TalkToExpertForm from '../components/TalkToExpertForm';
import { Button } from '@/components/ui/button';
import { Briefcase, Users, Target, Zap, Heart, TrendingUp } from 'lucide-react';

const Careers = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Growth Opportunities',
      description: 'Rapid career advancement in a fast-growing fintech company'
    },
    {
      icon: Users,
      title: 'Collaborative Culture',
      description: 'Work with talented professionals in a supportive environment'
    },
    {
      icon: Heart,
      title: 'Impact-Driven Work',
      description: 'Contribute to democratizing access to credit for SMEs across India'
    },
    {
      icon: Zap,
      title: 'Innovation Focus',
      description: 'Work with cutting-edge technology and data-driven solutions'
    }
  ];

  const openings = [
    {
      title: 'Senior Software Engineer',
      department: 'Technology',
      location: 'Bangalore',
      type: 'Full-time'
    },
    {
      title: 'Credit Risk Analyst',
      department: 'Risk & Underwriting',
      location: 'Mumbai',
      type: 'Full-time'
    },
    {
      title: 'Business Development Manager',
      department: 'Sales',
      location: 'Delhi NCR',
      type: 'Full-time'
    },
    {
      title: 'Product Manager',
      department: 'Product',
      location: 'Bangalore',
      type: 'Full-time'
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
                Join Our Mission
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white/90">
                Help us transform business financing for India's SME ecosystem
              </p>
              <Button 
                size="lg" 
                className="bg-[#00BFA6] hover:bg-[#00BFA6]/90"
              >
                View Open Positions
              </Button>
            </div>
          </div>
        </section>

        {/* Why Join Us Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-4">
                Why Join Credflow Capital?
              </h2>
              <p className="text-lg text-neutral-slateGrey max-w-2xl mx-auto">
                Be part of a team that's reshaping the future of business financing in India
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="inline-flex p-4 bg-gradient-secondary rounded-xl mb-6">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-charcoal mb-3">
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

        {/* Culture Section */}
        <section className="py-16 md:py-20 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-6">
                Our Culture
              </h2>
              <p className="text-xl text-neutral-slateGrey leading-relaxed mb-8">
                We believe in creating an environment where innovation thrives, ideas are valued, 
                and every team member can make a meaningful impact on India's business ecosystem.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                <div className="bg-card rounded-xl p-6 border border-border">
                  <div className="inline-flex p-3 bg-gradient-secondary rounded-lg mb-4">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-charcoal mb-3">
                    Mission-Driven
                  </h3>
                  <p className="text-neutral-slateGrey">
                    Every role contributes directly to our mission of democratizing business credit
                  </p>
                </div>
                
                <div className="bg-card rounded-xl p-6 border border-border">
                  <div className="inline-flex p-3 bg-gradient-secondary rounded-lg mb-4">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-charcoal mb-3">
                    Collaborative
                  </h3>
                  <p className="text-neutral-slateGrey">
                    Cross-functional teams working together to solve complex problems
                  </p>
                </div>
                
                <div className="bg-card rounded-xl p-6 border border-border">
                  <div className="inline-flex p-3 bg-gradient-secondary rounded-lg mb-4">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-charcoal mb-3">
                    Fast-Paced
                  </h3>
                  <p className="text-neutral-slateGrey">
                    Rapid execution with the agility to adapt and innovate quickly
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Open Positions Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-4">
                Open Positions
              </h2>
              <p className="text-lg text-neutral-slateGrey max-w-2xl mx-auto">
                Join our growing team and help shape the future of business financing
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto space-y-4">
              {openings.map((opening, index) => (
                <div key={index} className="bg-card rounded-xl p-6 border border-border hover:shadow-card transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="inline-flex p-3 bg-gradient-secondary rounded-lg">
                        <Briefcase className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-neutral-charcoal">
                          {opening.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-neutral-slateGrey">
                          <span>{opening.department}</span>
                          <span>•</span>
                          <span>{opening.location}</span>
                          <span>•</span>
                          <span>{opening.type}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline">
                      Apply Now
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <p className="text-neutral-slateGrey mb-4">
                Don't see a role that fits? We're always looking for exceptional talent.
              </p>
              <Button 
                variant="outline"
                onClick={() => setIsExpertFormOpen(true)}
              >
                Send Us Your Resume
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-primary-blue text-white">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                Ready to Make an Impact?
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Join us in building the future of business financing in India
              </p>
              <Button 
                size="lg" 
                className="bg-[#00BFA6] hover:bg-[#00BFA6]/90"
              >
                Explore Opportunities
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

export default Careers;