import { lazy, Suspense } from 'react';
import { SiteProvider, useSite } from './context/SiteContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingWhatsApp from './components/layout/FloatingWhatsApp';
import Hero from './components/sections/Hero';
import StatsStrip from './components/sections/StatsStrip';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Sectors from './components/sections/Sectors';
import Certificates from './components/sections/Certificates';
import Inspection from './components/sections/Inspection';
import Maintenance from './components/sections/Maintenance';
import Gallery from './components/sections/Gallery';
import Clients from './components/sections/Clients';
import WhyUs from './components/sections/WhyUs';
import Accreditations from './components/sections/Accreditations';
import Team from './components/sections/Team';
import CtaBand from './components/sections/CtaBand';
import QuoteForm from './components/sections/QuoteForm';
import Contact from './components/sections/Contact';

// The dashboard code is loaded only when the admin window opens (on /dashboard, see
// src/lib/adminAccess.js), so regular visitors never download it.
const AdminPortal = lazy(() => import('./components/admin/AdminPortal'));

function Site() {
  const { loadError, adminOpen } = useSite();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white">تخطي إلى المحتوى</a>
      <Navbar />
      {loadError && <p className="bg-amber-100 px-4 py-2 text-center text-sm text-amber-900">تعذر تحميل المحتوى المحدث، يتم عرض المحتوى الافتراضي.</p>}
      <main id="main">
        <Hero />
        <StatsStrip />
        <About />
        <Services />
        <Sectors />
        <Certificates />
        <Inspection />
        <Maintenance />
        <Gallery />
        <Clients />
        <WhyUs />
        <Accreditations />
        <Team />
        <CtaBand />
        <QuoteForm />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      {adminOpen && (
        <Suspense fallback={null}>
          <AdminPortal />
        </Suspense>
      )}
    </>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <Site />
    </SiteProvider>
  );
}
