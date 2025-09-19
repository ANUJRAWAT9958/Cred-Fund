import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const testimonials = [
    {
      quote: "Credflow Capital enabled us to expand our dealer network without locking our own cash. Dealer sales grew 40% in 12 months.",
      author: "CFO, Mid-Corporate Anchor",
      company: "Manufacturing Sector",
      role: "Chief Financial Officer"
    },
    {
      quote: "Our vendor payments were accelerated from 90 days to 35 days. That improved our delivery reliability by 25%.",
      author: "Founder, SME Vendor",
      company: "Automotive Parts Supplier",
      role: "Founder & CEO"
    },
    {
      quote: "Through Credflow's underwriting engine, we were able to access curated SME borrowers and expand our lending book with confidence.",
      author: "Business Head, NBFC Partner",
      company: "Leading NBFC",
      role: "Business Head - SME Finance"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-16 md:py-20 bg-neutral-lightGrey">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-headline font-semibold text-neutral-charcoal mb-4">
            What Our Partners Say
          </h2>
          <p className="text-lg text-neutral-slateGrey max-w-2xl mx-auto">
            Real stories from businesses that have transformed their growth with Credflow Capital
          </p>
        </div>
        
      <div className="max-w-4xl mx-auto relative">
        <div className="bg-card rounded-2xl p-8 md:p-12 shadow-elevated border border-border">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="inline-flex p-3 bg-gradient-secondary rounded-lg">
                <Quote className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <blockquote className="text-xl md:text-2xl text-neutral-charcoal leading-relaxed mb-6 font-medium">
                "{testimonials[currentIndex].quote}"
              </blockquote>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-secondary rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">
                      {testimonials[currentIndex].author.split(',')[0].split(' ').map(name => name[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-secondary-teal">
                      {testimonials[currentIndex].author}
                    </div>
                    <div className="text-neutral-slateGrey">
                      {testimonials[currentIndex].company}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                <button
                  onClick={prevTestimonial}
                  className="p-3 rounded-full bg-secondary-teal/10 hover:bg-secondary-teal/20 transition-colors min-h-touch min-w-touch"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-5 w-5 text-secondary-teal" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="p-3 rounded-full bg-secondary-teal/10 hover:bg-secondary-teal/20 transition-colors min-h-touch min-w-touch"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-5 w-5 text-secondary-teal" />
                </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center mt-6 md:mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-3 w-3 rounded-full transition-all min-h-touch min-w-touch ${
                index === currentIndex 
                  ? 'bg-secondary-teal w-8' 
                  : 'bg-neutral-slateGrey/30 hover:bg-neutral-slateGrey/50'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
      </div>
    </section>
  );
};

export default Testimonials;