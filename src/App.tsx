import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ServicesPage from '@/pages/ServicesPage';
import InternationalShippingPage from '@/pages/InternationalShippingPage';
import CourierServicesPage from '@/pages/CourierServicesPage';
import { SeaFreightPage, RoadFreightPage } from '@/pages/CargoFreightPages';
import { FreightForwardingPage, AirFreightPage } from '@/pages/FreightForwardingPages';
import TrackingPage from '@/pages/TrackingPage';
import TrackingResultPage from '@/pages/TrackingResultPage';
import DeliveryRequestPage from '@/pages/DeliveryRequestPage';
import QuotePage from '@/pages/QuotePage';
import ContactPage from '@/pages/ContactPage';
import { PrivacyPolicyPage, TermsPage, CookiePolicyPage } from '@/pages/LegalPages';
import AdminApp from '@/admin/AdminApp';

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="font-display text-6xl font-bold text-navy-800">404</p>
      <p className="text-navy-600">The page you are looking for could not be found.</p>
      <a href="/" className="btn-navy mt-2">Back to Home</a>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/international-shipping" element={<InternationalShippingPage />} />
          <Route path="/courier-services" element={<CourierServicesPage />} />
          <Route path="/cargo-freight" element={<FreightForwardingPage />} />
          <Route path="/air-freight" element={<AirFreightPage />} />
          <Route path="/sea-freight" element={<SeaFreightPage />} />
          <Route path="/road-freight" element={<RoadFreightPage />} />
          <Route path="/track" element={<TrackingPage />} />
          <Route path="/track/:trackingNumber" element={<TrackingResultPage />} />
          <Route path="/request-delivery" element={<DeliveryRequestPage />} />
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/cookie-policy" element={<CookiePolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="/admin/*" element={<AdminApp />} />
      </Routes>
    </BrowserRouter>
  );
}
