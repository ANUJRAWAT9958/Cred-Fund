import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import BackedByPartners from '../components/BackedByPartners';
import KeyBenefits from '../components/KeyBenefits';
import HowItWorks from '../components/HowItWorks';
import Solutions from '../components/Solutions';
import ProofMetrics from '../components/ProofMetrics';
import Testimonials from '../components/Testimonials';

import ComplianceNote from '../components/ComplianceNote';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <BackedByPartners />
        <HowItWorks />
        <KeyBenefits />
        <Solutions />
        <ProofMetrics />
        <Testimonials />
        <ComplianceNote />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
