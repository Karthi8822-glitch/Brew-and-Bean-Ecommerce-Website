import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OurStory } from './components/OurStory';
import { MenuSection } from './components/MenuSection';
import { BestSellers } from './components/BestSellers';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CustomerReviews } from './components/CustomerReviews';
import { Gallery } from './components/Gallery';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { Toast } from './components/Toast';
import { MotionTestBadge } from './components/MotionTestBadge';
import { AuthModal } from './components/AuthModal';
import { CustomerDashboard } from './components/CustomerDashboard';
import { AdminDashboard } from './components/AdminDashboard';

export function App() {
  const [customerDashboardOpen, setCustomerDashboardOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-[#FFFDF8] text-[#211812] font-sans selection:bg-[#B87945] selection:text-white">
          {/* Navigation Bar */}
          <Navbar
            onOpenDashboard={() => setCustomerDashboardOpen(true)}
            onOpenAdmin={() => setAdminDashboardOpen(true)}
          />

          {/* Main Content Sections */}
          <main>
            <Hero />
            <OurStory />
            <MenuSection />
            <BestSellers />
            <WhyChooseUs />
            <CustomerReviews />
            <Gallery />
            <ContactSection />
          </main>

          {/* Footer */}
          <Footer />

          {/* Shopping Cart Drawer with Supabase Server-Verified Checkout */}
          <CartDrawer onOpenDashboard={() => setCustomerDashboardOpen(true)} />

          {/* Customer Patron Dashboard */}
          <CustomerDashboard
            isOpen={customerDashboardOpen}
            onClose={() => setCustomerDashboardOpen(false)}
          />

          {/* Admin Command Console */}
          <AdminDashboard
            isOpen={adminDashboardOpen}
            onClose={() => setAdminDashboardOpen(false)}
          />

          {/* Authentication Modal */}
          <AuthModal />

          {/* Floating Notification Toast */}
          <Toast />

          {/* Motion Animation Verification Badge */}
          <MotionTestBadge />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
