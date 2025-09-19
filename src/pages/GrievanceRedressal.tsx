import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const GrievanceRedressal = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <Header />
      
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-primary-indigo mb-8">Grievance Redressal</h1>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">Our Commitment</h2>
              <p className="text-muted-foreground mb-4">
                At Credflow Capital, we are committed to providing excellent service to our customers. We have established a comprehensive grievance redressal mechanism to address any concerns or complaints you may have.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">How to File a Complaint</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-primary-indigo mb-2">Step 1: Contact Our Customer Support</h3>
                  <p className="text-muted-foreground mb-2">
                    Email: hello@credflowcapital.com<br/>
                    Phone: +91 98765 43210<br/>
                    Response Time: Within 24 hours
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-primary-indigo mb-2">Step 2: Escalation to Grievance Officer</h3>
                  <p className="text-muted-foreground mb-2">
                    If not resolved at Level 1:<br/>
                    Email: grievance@credflowcapital.com<br/>
                    Response Time: Within 7 working days
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-primary-indigo mb-2">Step 3: Principal Nodal Officer</h3>
                  <p className="text-muted-foreground mb-2">
                    If still not resolved:<br/>
                    Email: pno@credflowcapital.com<br/>
                    Response Time: Within 30 days
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">Types of Complaints We Handle</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Service-related issues</li>
                <li>Application processing delays</li>
                <li>Documentation concerns</li>
                <li>Communication problems</li>
                <li>Platform technical issues</li>
                <li>Data privacy concerns</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">Information Required for Complaints</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Your name and contact information</li>
                <li>Application reference number (if applicable)</li>
                <li>Detailed description of the issue</li>
                <li>Supporting documents or evidence</li>
                <li>Expected resolution</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">External Grievance Channels</h2>
              <p className="text-muted-foreground mb-4">
                If your complaint is not resolved through our internal mechanism, you may approach:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Reserve Bank of India - Ombudsman Scheme</li>
                <li>Consumer Protection Act remedies</li>
                <li>Relevant regulatory authorities</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">Complaint Status Tracking</h2>
              <p className="text-muted-foreground mb-4">
                You can track the status of your complaint by contacting our customer support team with your complaint reference number.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary-indigo mb-4">Our Promise</h2>
              <p className="text-muted-foreground mb-4">
                We are committed to resolving all complaints fairly, transparently, and within the specified timeframes. Your feedback helps us improve our services.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default GrievanceRedressal;