import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <Header />
      
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-primary-indigo mb-8">Terms of Service</h1>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground mb-4">
                By accessing and using Credflow Capital's services, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">2. Service Description</h2>
              <p className="text-muted-foreground mb-4">
                Credflow Capital is a facilitation platform that connects businesses with RBI-regulated NBFC and bank partners for various financing solutions including dealer financing, vendor financing, invoice discounting, asset leasing, working capital, and term loans.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">3. Eligibility</h2>
              <p className="text-muted-foreground mb-4">
                Our services are available to businesses and individuals who meet the eligibility criteria set by our lending partners. All applications are subject to credit assessment, KYC verification, and proper documentation.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">4. Platform Role</h2>
              <p className="text-muted-foreground mb-4">
                Credflow Capital acts as a facilitator between borrowers and lenders. We are not a lender ourselves and do not make credit decisions. All financing decisions, terms, rates, and conditions are determined by our partner financial institutions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">5. User Responsibilities</h2>
              <p className="text-muted-foreground mb-4">
                Users must provide accurate, complete, and up-to-date information. Any misrepresentation may result in application rejection or termination of services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">6. Privacy and Data Protection</h2>
              <p className="text-muted-foreground mb-4">
                We are committed to protecting your privacy and handling your data in accordance with applicable laws and our Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">7. Limitations of Liability</h2>
              <p className="text-muted-foreground mb-4">
                Credflow Capital shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">8. Modifications</h2>
              <p className="text-muted-foreground mb-4">
                We reserve the right to modify these terms at any time. Users will be notified of significant changes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">9. Contact Information</h2>
              <p className="text-muted-foreground mb-4">
                For questions about these Terms of Service, please contact us at hello@credflowcapital.com
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;