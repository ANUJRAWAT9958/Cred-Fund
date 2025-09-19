import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <Header />
      
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-primary-indigo mb-8">Privacy Policy</h1>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">1. Information We Collect</h2>
              <p className="text-muted-foreground mb-4">
                We collect information you provide directly to us, such as when you create an account, apply for financing, or contact us for support. This may include personal information, business information, and financial data.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">2. How We Use Your Information</h2>
              <p className="text-muted-foreground mb-4">
                We use the information we collect to provide, maintain, and improve our services, process applications, communicate with you, and comply with legal obligations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">3. Information Sharing</h2>
              <p className="text-muted-foreground mb-4">
                We may share your information with our partner lenders, service providers, and as required by law. We do not sell your personal information to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">4. Data Security</h2>
              <p className="text-muted-foreground mb-4">
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">5. Data Retention</h2>
              <p className="text-muted-foreground mb-4">
                We retain your information for as long as necessary to provide our services and comply with our legal obligations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">6. Your Rights</h2>
              <p className="text-muted-foreground mb-4">
                You have certain rights regarding your personal information, including the right to access, update, or delete your information, subject to applicable laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">7. Cookies and Tracking</h2>
              <p className="text-muted-foreground mb-4">
                We use cookies and similar tracking technologies to improve your experience on our website and analyze usage patterns.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">8. Updates to This Policy</h2>
              <p className="text-muted-foreground mb-4">
                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">9. Contact Us</h2>
              <p className="text-muted-foreground mb-4">
                If you have any questions about this Privacy Policy, please contact us at hello@credflowcapital.com
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;