import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const navigation = [
    {
      name: 'Solutions',
      href: '/solutions',
      dropdown: [
        { name: 'Dealer Financing', href: '/solutions/dealer-financing' },
        { name: 'Vendor Financing', href: '/solutions/vendor-financing' },
        { name: 'Purchase Invoice Discounting', href: '/solutions/purchase-invoice-discounting' },
        { name: 'Asset Leasing', href: '/solutions/asset-leasing' },
        { name: 'Working Capital', href: '/solutions/wcdl' },
        { name: 'Term Loans', href: '/solutions/term-loans' }
      ]
    },
    { name: 'For Anchors', href: '/for-anchors' },
    { name: 'For Channel Partners', href: '/for-channel-partners' },
    { name: 'Why Credflow', href: '/why-credflow' },
    { name: 'Lenders & Partners', href: '/lenders-partners' },
    { name: 'Resources', href: '/resources' },
    { name: 'About', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 border-b border-border">
      <nav className="container mx-auto px-4 flex h-16 items-center justify-between md:px-6">
        {/* Logo */}
        <div className="flex items-center flex-shrink-0">
          <a href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 md:h-9 md:w-9 bg-gradient-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg md:text-xl">C</span>
            </div>
            <span className="text-lg md:text-xl font-bold text-neutral-charcoal hidden xs:block">
              Credflow Capital
            </span>
          </a>
        </div>

        {/* Desktop Navigation - Hidden on mobile */}
        <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {navigation.slice(0, 6).map((item) => (
            <div key={item.name} className="relative">
              {item.dropdown ? (
                <div className="relative group">
                  <button className="flex items-center space-x-1 text-sm text-neutral-slateGrey hover:text-primary-blue transition-colors whitespace-nowrap py-2">
                    <span>{item.name}</span>
                    <ChevronDown className="h-3 w-3" />
                  </button>
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    {item.dropdown.map((subItem) => (
                      <a
                        key={subItem.name}
                        href={subItem.href}
                        className="block px-4 py-2 text-sm text-neutral-slateGrey hover:text-primary-blue hover:bg-muted transition-colors"
                      >
                        {subItem.name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  href={item.href}
                  className="text-sm text-neutral-slateGrey hover:text-primary-blue transition-colors whitespace-nowrap py-2"
                >
                  {item.name}
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Desktop CTA Buttons - Removed Login/Get Started */}
        <div className="hidden md:flex items-center space-x-2 lg:space-x-3">
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden p-3 -mr-2 min-h-touch min-w-touch flex items-center justify-center"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-card border-b border-border lg:hidden z-50 max-h-[80vh] overflow-y-auto shadow-elevated">
            <div className="container px-4 py-6 space-y-1">
              {navigation.map((item) => (
                <div key={item.name} className="border-b border-border/30 pb-4 last:border-b-0">
                  <a
                    href={item.href}
                    className="block text-lg font-medium text-neutral-charcoal hover:text-primary-blue transition-colors py-3 min-h-touch flex items-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                  {item.dropdown && (
                    <div className="ml-4 mt-2 space-y-1">
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem.name}
                          href={subItem.href}
                          className="block text-base text-neutral-slateGrey hover:text-primary-blue transition-colors py-2 min-h-touch flex items-center"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {subItem.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;