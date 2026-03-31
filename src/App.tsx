import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './store';
import Layout from './components/Layout';
import Home from './pages/Home';
import Checkout from './pages/Checkout';
import { Modals } from './components/Modals';

export default function App() {
  return (
    <StoreProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </Layout>
        <Modals />
      </Router>
    </StoreProvider>
  );
}
