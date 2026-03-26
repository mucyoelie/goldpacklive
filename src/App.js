import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

import { ThemeProvider } from './context/ThemeContext';
import GlobalStyles      from './components/GlobalStyles';
import ScrollTop         from './components/ScrollTop';
import Navbar            from './components/Navbar';
import Footer            from './components/Footer';

import HomePage        from './pages/HomePage';
import AboutPage       from './pages/AboutPage';
import ServicesPage    from './pages/ServicesPage';
import ProductsPage    from './pages/ProductsPage';
import PartnershipPage from './pages/PartnershipPage';
import ContactPage     from './pages/ContactPage';
import NotFoundPage    from './pages/NotFoundPage';

function Layout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/"            element={<HomePage />}        />
          <Route path="/about"       element={<AboutPage />}       />
          <Route path="/services"    element={<ServicesPage />}    />
          <Route path="/products"    element={<ProductsPage />}    />
          <Route path="/partnership" element={<PartnershipPage />} />
          <Route path="/contact"     element={<ContactPage />}     />
          <Route path="*"            element={<NotFoundPage />}    />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <GlobalStyles />
      <Router>
        <ScrollTop />
        <Layout />
      </Router>
    </ThemeProvider>
  );
}
