import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollProgressBar from './components/ScrollProgressBar';
import PageTestimHero from './components/p202302soulplan/TestimHero/PageTestimHero';
import PageImpressum from './components/PageImpressum';
import PageDatenschutz from './components/PageDatenschutz';
import PageAGB from './components/PageAGB';
import PageSupport from './components/PageSupport';
import PagePartner from './components/PagePartner';
import PageNotFound from './components/PageNotFound';

export function AppRoutes() {
  return (
    <>
      <ScrollProgressBar />
      <Routes>
        <Route path="/" element={<PageTestimHero version="TestimHero" />} />
        <Route path="/admin/impressum" element={<PageImpressum />} />
        <Route path="/admin/datenschutz" element={<PageDatenschutz />} />
        <Route path="/admin/agb" element={<PageAGB />} />
        <Route path="/support" element={<PageSupport />} />
        <Route path="/partner" element={<PagePartner />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
