import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import DealerFinancing from "./pages/DealerFinancing";
import VendorFinancing from "./pages/VendorFinancing";
import InvoiceDiscounting from "./pages/InvoiceDiscounting";
import AssetLeasing from "./pages/AssetLeasing";
import WorkingCapital from "./pages/WorkingCapital";
import TermLoans from "./pages/TermLoans";
import ForAnchors from "./pages/ForAnchors";
import ForChannelPartners from "./pages/ForChannelPartners";
import LendersPartners from "./pages/LendersPartners";
import WhyCredflow from "./pages/WhyCredflow";
import Resources from "./pages/Resources";
import About from "./pages/About";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import GrievanceRedressal from "./pages/GrievanceRedressal";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/solutions/dealer-financing" element={<DealerFinancing />} />
          <Route path="/solutions/vendor-financing" element={<VendorFinancing />} />
          <Route path="/solutions/purchase-invoice-discounting" element={<InvoiceDiscounting />} />
          <Route path="/solutions/asset-leasing" element={<AssetLeasing />} />
          <Route path="/solutions/wcdl" element={<WorkingCapital />} />
          <Route path="/solutions/term-loans" element={<TermLoans />} />
          <Route path="/for-anchors" element={<ForAnchors />} />
          <Route path="/for-channel-partners" element={<ForChannelPartners />} />
          <Route path="/lenders-partners" element={<LendersPartners />} />
          <Route path="/why-credflow" element={<WhyCredflow />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal/terms" element={<TermsOfService />} />
          <Route path="/legal/privacy" element={<PrivacyPolicy />} />
          <Route path="/legal/grievance" element={<GrievanceRedressal />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
