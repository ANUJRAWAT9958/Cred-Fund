import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Loader2 } from 'lucide-react';

interface TalkToExpertFormProps {
  isOpen: boolean;
  onClose: () => void;
  defaultFinancingType?: string;
}

const TalkToExpertForm: React.FC<TalkToExpertFormProps> = ({
  isOpen,
  onClose,
  defaultFinancingType = ''
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    turnover: '',
    contact_person: '',
    message: '',
    financing_type: defaultFinancingType
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('expert_requests')
        .insert([formData]);

      if (error) throw error;

      toast({
        title: "Request Submitted Successfully!",
        description: "Our expert will contact you within 24 hours.",
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        turnover: '',
        contact_person: '',
        message: '',
        financing_type: defaultFinancingType
      });
      
      onClose();
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: "Error",
        description: "Failed to submit request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] max-h-[85vh] overflow-y-auto m-4 w-[calc(100vw-2rem)]">
        <DialogHeader className="pb-4">
          <DialogTitle className="text-xl md:text-2xl font-semibold text-neutral-charcoal">
            Talk to Expert
          </DialogTitle>
          <DialogDescription className="text-neutral-slateGrey text-sm md:text-base">
            Tell us about your financing needs and our expert will contact you within 24 hours.
            <span className="block mt-2 text-xs md:text-sm text-neutral-slateGrey">
              We'll respond within 24 hrs. No obligations.
            </span>
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 mt-4">
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">Full Name *</Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                required
                placeholder="Enter your full name"
                className="h-12 text-base"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                required
                placeholder="Enter your email"
                className="h-12 text-base"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="company" className="text-sm font-medium">Company Name *</Label>
              <Input
                id="company"
                type="text"
                value={formData.company}
                onChange={(e) => handleInputChange('company', e.target.value)}
                placeholder="Enter company name"
                required
                className="h-12 text-base"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="turnover" className="text-sm font-medium">Annual Turnover</Label>
              <Select
                value={formData.turnover || ''}
                onValueChange={(value) => handleInputChange('turnover', value)}
              >
                <SelectTrigger className="h-12 text-base">
                  <SelectValue placeholder="Select turnover range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="below-1cr">Below ₹1 Cr</SelectItem>
                  <SelectItem value="1-5cr">₹1-5 Cr</SelectItem>
                  <SelectItem value="5-25cr">₹5-25 Cr</SelectItem>
                  <SelectItem value="25-100cr">₹25-100 Cr</SelectItem>
                  <SelectItem value="above-100cr">Above ₹100 Cr</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contact_person" className="text-sm font-medium">Contact Person *</Label>
              <Input
                id="contact_person"
                type="text"
                value={formData.contact_person}
                onChange={(e) => handleInputChange('contact_person', e.target.value)}
                required
                placeholder="Enter contact person name"
                className="h-12 text-base"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium">Mobile *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="+91 98765 43210"
                required
                className="h-12 text-base"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="financing_type" className="text-sm font-medium">Financing Type</Label>
            <Select
              value={formData.financing_type}
              onValueChange={(value) => handleInputChange('financing_type', value)}
            >
              <SelectTrigger className="h-12 text-base">
                <SelectValue placeholder="Select financing type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dealer-financing">Dealer Financing</SelectItem>
                <SelectItem value="vendor-financing">Vendor Financing</SelectItem>
                <SelectItem value="invoice-discounting">Invoice Discounting</SelectItem>
                <SelectItem value="asset-leasing">Asset Leasing</SelectItem>
                <SelectItem value="working-capital">Working Capital</SelectItem>
                <SelectItem value="term-loans">Term Loans</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="message" className="text-sm font-medium">Message</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => handleInputChange('message', e.target.value)}
              placeholder="Tell us about your specific financing requirements..."
              rows={4}
              className="text-base resize-none"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="order-2 sm:order-1 sm:flex-1"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="order-1 sm:order-2 sm:flex-1"
              disabled={isSubmitting}
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit Request
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TalkToExpertForm;