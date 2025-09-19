import React from 'react';
import { Shield, AlertCircle } from 'lucide-react';

const ComplianceNote = () => {
  return (
    <section className="py-8 bg-neutral-lightGrey border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start space-x-4 p-6 bg-card rounded-lg border border-border">
            <div className="flex-shrink-0">
              <Shield className="h-6 w-6 text-primary-blue" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-neutral-charcoal mb-2 flex items-center">
                <AlertCircle className="h-4 w-4 mr-2 text-info-blue" />
                Important Compliance Information
              </h3>
              <p className="text-neutral-slateGrey text-sm leading-relaxed">
                All credit subject to eligibility, KYC, and credit assessment. Interest rates, processing fees, and terms 
                are determined by the respective lending partners based on credit assessment and risk evaluation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComplianceNote;