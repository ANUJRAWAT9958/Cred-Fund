import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TalkToExpertForm from '../components/TalkToExpertForm';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Head Office',
      details: ['Bangalore, Karnataka', 'India']
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 80 4567 8900']
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@credflowcapital.com', 'support@credflowcapital.com']
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 9:00 AM - 2:00 PM']
    }
  ];

  const departments = [
    {
      title: 'General Inquiries',
      description: 'For general questions about our services',
      contact: 'info@credflowcapital.com'
    },
    {
      title: 'Business Development',
      description: 'For anchor partnerships and business opportunities',
      contact: 'partnerships@credflowcapital.com'
    },
    {
      title: 'Customer Support',
      description: 'For existing customers needing assistance',
      contact: 'support@credflowcapital.com'
    },
    {
      title: 'Media & Press',
      description: 'For media inquiries and press relations',
      contact: 'media@credflowcapital.com'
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
                Get in Touch
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white/90">
                We're here to help with all your financing needs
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

        {/* Contact Information Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-4">
                Contact Information
              </h2>
              <p className="text-lg text-neutral-slateGrey max-w-2xl mx-auto">
                Reach out to us through any of these channels
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="inline-flex p-4 bg-gradient-secondary rounded-xl mb-6">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-charcoal mb-3">
                      {info.title}
                    </h3>
                    <div className="space-y-1">
                      {info.details.map((detail, dIndex) => (
                        <p key={dIndex} className="text-neutral-slateGrey">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Departments Section */}
        <section className="py-16 md:py-20 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-4">
                Contact by Department
              </h2>
              <p className="text-lg text-neutral-slateGrey max-w-2xl mx-auto">
                Get in touch with the right team for your specific needs
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {departments.map((dept, index) => (
                <div key={index} className="bg-card rounded-xl p-6 border border-border">
                  <h3 className="text-lg font-semibold text-neutral-charcoal mb-3">
                    {dept.title}
                  </h3>
                  <p className="text-neutral-slateGrey mb-4">
                    {dept.description}
                  </p>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-secondary-teal" />
                    <a 
                      href={`mailto:${dept.contact}`} 
                      className="text-secondary-teal hover:text-secondary-teal/80 transition-colors"
                    >
                      {dept.contact}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Contact Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-secondary text-white rounded-2xl p-8 md:p-12 text-center">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                  Need Immediate Assistance?
                </h2>
                <p className="text-xl text-white/90 mb-8">
                  Our experts are available to discuss your financing requirements
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="bg-[#00BFA6] hover:bg-[#00BFA6]/90"
                    onClick={() => setIsExpertFormOpen(true)}
                  >
                    Schedule a Call
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="border-white text-white hover:bg-white hover:text-secondary-teal"
                  >
                    Download Brochure
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Office Hours & Response Times */}
        <section className="py-16 md:py-20 bg-neutral-lightGrey">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-6">
                Response Times
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-card rounded-xl p-6 border border-border">
                  <div className="text-2xl font-bold text-primary-blue mb-2">
                    24 Hours
                  </div>
                  <p className="text-neutral-slateGrey">
                    Expert consultation requests
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 border border-border">
                  <div className="text-2xl font-bold text-primary-blue mb-2">
                    4 Hours
                  </div>
                  <p className="text-neutral-slateGrey">
                    General inquiries during business hours
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 border border-border">
                  <div className="text-2xl font-bold text-primary-blue mb-2">
                    Same Day
                  </div>
                  <p className="text-neutral-slateGrey">
                    Customer support for existing clients
                  </p>
                </div>
              </div>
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

export default Contact;