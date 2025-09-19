import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TalkToExpertForm from '../components/TalkToExpertForm';
import { Button } from '@/components/ui/button';
import { FileText, HelpCircle, BookOpen, ArrowRight } from 'lucide-react';

const Resources = () => {
  const [isExpertFormOpen, setIsExpertFormOpen] = useState(false);

  const caseStudies = [
    {
      title: 'Manufacturing Anchor: 40% Growth in Dealer Sales',
      description: 'How a mid-size manufacturer expanded their dealer network without blocking working capital',
      sector: 'Manufacturing'
    },
    {
      title: 'Automotive Vendor: 25% Improvement in Delivery',
      description: 'Accelerated payments reduced vendor delivery cycles from 90 to 35 days',
      sector: 'Automotive'
    }
  ];

  const faqClusters = [
    {
      title: 'Dealer Financing',
      questions: ['What is dealer financing?', 'How does it work?', 'What are the requirements?']
    },
    {
      title: 'Vendor Financing',
      questions: ['How can vendors access credit?', 'What documents are needed?', 'Processing time?']
    },
    {
      title: 'Invoice Discounting',
      questions: ['What invoices are eligible?', 'Discount rates?', 'Settlement process?']
    },
    {
      title: 'Asset Leasing',
      questions: ['What assets can be financed?', 'Lease terms?', 'Down payment requirements?']
    },
    {
      title: 'Working Capital',
      questions: ['Credit limit calculation?', 'Collateral requirements?', 'Interest rates?']
    }
  ];

  const guides = [
    {
      title: 'Complete Guide to Supply Chain Financing',
      description: 'Understanding different financing options for your business ecosystem',
      type: 'Guide'
    },
    {
      title: 'SME Credit Assessment: What Lenders Look For',
      description: 'Key factors that determine your creditworthiness and approval chances',
      type: 'Guide'
    },
    {
      title: 'Digital Lending: Benefits and Best Practices',
      description: 'How digital processes are transforming business financing',
      type: 'Guide'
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
                Resources & Insights
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white/90">
                Learn, explore, and make informed financing decisions
              </p>
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-4">
                Case Studies
              </h2>
              <p className="text-lg text-neutral-slateGrey max-w-2xl mx-auto">
                Real success stories from businesses that transformed with Credflow Capital
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {caseStudies.map((study, index) => (
                <div key={index} className="bg-card rounded-xl p-6 border border-border shadow-card">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="inline-flex p-3 bg-gradient-secondary rounded-lg">
                        <FileText className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-secondary-teal font-medium mb-2">
                        {study.sector}
                      </div>
                      <h3 className="text-lg font-semibold text-neutral-charcoal mb-3">
                        {study.title}
                      </h3>
                      <p className="text-neutral-slateGrey mb-4">
                        {study.description}
                      </p>
                      <Button variant="outline" size="sm">
                        Read Case Study
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Clusters Section */}
        <section className="py-16 md:py-20 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-neutral-slateGrey max-w-2xl mx-auto">
                Find answers to common questions about our financing solutions
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {faqClusters.map((cluster, index) => (
                <div key={index} className="bg-card rounded-xl p-6 border border-border">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="inline-flex p-2 bg-gradient-secondary rounded-lg">
                      <HelpCircle className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-charcoal">
                      {cluster.title}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {cluster.questions.map((question, qIndex) => (
                      <li key={qIndex} className="text-sm text-neutral-slateGrey hover:text-primary-blue cursor-pointer transition-colors">
                        • {question}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guides Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-charcoal mb-4">
                Guides & Resources
              </h2>
              <p className="text-lg text-neutral-slateGrey max-w-2xl mx-auto">
                In-depth guides to help you navigate business financing
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {guides.map((guide, index) => (
                <div key={index} className="bg-card rounded-xl p-6 border border-border shadow-card">
                  <div className="inline-flex p-3 bg-gradient-secondary rounded-lg mb-4">
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-sm text-secondary-teal font-medium mb-2">
                    {guide.type}
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-charcoal mb-3">
                    {guide.title}
                  </h3>
                  <p className="text-neutral-slateGrey mb-4">
                    {guide.description}
                  </p>
                  <Button variant="outline" size="sm">
                    Read Guide
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-primary-blue text-white">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                Still Have Questions?
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Our experts are here to help you understand the best financing options for your business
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

export default Resources;