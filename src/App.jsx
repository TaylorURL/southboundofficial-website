import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from '@components/layout/Header.jsx';
import Footer from '@components/layout/Footer.jsx';
import HomeView from '@views/home/HomeView.jsx';
import ShopView from '@views/shop/ShopView.jsx';
import CategoryView from '@views/shop/CategoryView.jsx';
import GiveawayView from '@views/giveaways/GiveawayView.jsx';
import HowItWorksView from '@views/giveaways/HowItWorksView.jsx';
import WinnersView from '@views/giveaways/WinnersView.jsx';
import FAQView from '@views/faqs/FAQView.jsx';
import NotFoundView from '@views/errors/NotFoundView.jsx';
import RulesView from '@views/giveaways/RulesView.jsx';
import PrivacyView from '@views/legal/PrivacyView.jsx';
import TermsView from '@views/legal/TermsView.jsx';
import ContactView from '@views/contact/ContactView.jsx';
import { useClickEffect } from '@app/hooks/chrome/useClickEffect.js';

// A new page opens at its top, or at the section its link names. It opens
// there at once: the page's smooth scrolling would otherwise slide the new page
// up from wherever the last one was left.
function ScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  useClickEffect();

  return (
    <>
      <ScrollOnNavigate />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/shop" element={<ShopView />} />
          <Route path="/shop/:category" element={<CategoryView />} />
          <Route path="/giveaway" element={<GiveawayView />} />
          <Route path="/how-it-works" element={<HowItWorksView />} />
          <Route path="/winners" element={<WinnersView />} />
          <Route path="/faq" element={<FAQView />} />
          <Route path="/rules" element={<RulesView />} />
          <Route path="/privacy" element={<PrivacyView />} />
          <Route path="/terms" element={<TermsView />} />
          <Route path="/contact" element={<ContactView />} />
          <Route path="*" element={<NotFoundView />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
