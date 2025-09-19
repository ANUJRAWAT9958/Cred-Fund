import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'Solutions',
      links: [
        { name: 'Dealer Financing', href: '/solutions/dealer-financing' },
        { name: 'Vendor Financing', href: '/solutions/vendor-financing' },
        { name: 'Invoice Discounting', href: '/solutions/purchase-invoice-discounting' },
        { name: 'Asset Leasing', href: '/solutions/asset-leasing' },
        { name: 'Working Capital', href: '/solutions/wcdl' },
        { name: 'Term Loans', href: '/solutions/term-loans' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Why Credflow', href: '/why-credflow' },
        { name: 'Careers', href: '/careers' },
        { name: 'Lenders & Partners', href: '/lenders-partners' }
      ]
    },
    {
      title: 'For Business',
      links: [
        { name: 'For Anchors', href: '/for-anchors' },
        { name: 'For Channel Partners', href: '/for-channel-partners' },
        { name: 'Case Studies', href: '/resources/case-studies' },
        { name: 'FAQs', href: '/resources/faqs' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Blog', href: '/resources' },
        { name: 'Guides', href: '/resources/guides' },
        { name: 'Support', href: '/contact' },
        { name: 'Documentation', href: '/resources' }
      ]
    }
  ];

  return (
    <footer className="bg-primary-indigo text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="h-10 w-10 bg-gradient-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="text-xl md:text-2xl font-bold">Credflow Capital</span>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              Empowering businesses across India with smart financing solutions. 
              From supply chain finance to growth capital - we fuel your success.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-secondary-teal" />
                <span className="text-white/80">Mumbai, Delhi, Bangalore</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-secondary-teal" />
                <span className="text-white/80">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-secondary-teal" />
                <span className="text-white/80">hello@credflowcapital.com</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      className="text-white/70 hover:text-secondary-teal transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6 md:py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            {/* Legal Links */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 lg:gap-6 text-sm">
              <a href="/legal/terms" className="text-white/70 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="/legal/privacy" className="text-white/70 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="/legal/grievance" className="text-white/70 hover:text-white transition-colors">
                Grievance Redressal
              </a>
            </div>

          </div>
          
          {/* Compliance Disclaimer */}
          <div className="mt-6 md:mt-8 p-4 md:p-6 bg-white/5 rounded-lg border border-white/10">
            <p className="text-xs md:text-sm text-white/70 leading-relaxed">
              <strong className="text-white">Disclaimer:</strong> All financing solutions are provided by RBI-regulated NBFC and bank partners. 
              Approvals, rates, and limits are subject to credit assessment, KYC, and documentation. 
              Credflow Capital is a facilitation platform, not a lender. Illustrative metrics only; actual results vary.
            </p>
          </div>
          
          {/* Copyright */}
          <div className="mt-4 md:mt-6 text-center">
            <p className="text-xs md:text-sm text-white/60">
              © 2024 Credflow Capital. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;