import { SiteProvider, useSite } from './context/SiteContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingWhatsApp from './components/layout/FloatingWhatsApp';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Sectors from './components/sections/Sectors';
import Clients from './components/sections/Clients';
import QuoteForm from './components/sections/QuoteForm';
import Contact from './components/sections/Contact';
import AdminPortal from './components/admin/AdminPortal';

function Site() {
  const { loadError } = useSite();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white">تخطي إلى المحتوى</a>
      <Navbar />
      {loadError && <p className="bg-amber-100 px-4 py-2 text-center text-sm text-amber-900">تعذر تحميل المحتوى المحدث، يتم عرض المحتوى الافتراضي.</p>}
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Sectors />
        <Clients />
        <QuoteForm />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <AdminPortal />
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
