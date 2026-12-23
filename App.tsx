import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollProgressBar from './components/ScrollProgressBar';

const PageTestimHero = React.lazy(() => import('./components/p202302soulplan/TestimHero/PageTestimHero'));
const PageImpressum = React.lazy(() => import('./components/PageImpressum'));
const PageDatenschutz = React.lazy(() => import('./components/PageDatenschutz'));
const PageAGB = React.lazy(() => import('./components/PageAGB'));

export default function App() {
  return (
    <BrowserRouter>
      <ScrollProgressBar />
      <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center text-slate-400">Lade Inhalte...</div>}>
        <Routes>
          <Route path="/" element={<PageTestimHero version="TestimHero" />} />
          <Route path="/admin/impressum" element={<PageImpressum />} />
          <Route path="/admin/datenschutz" element={<PageDatenschutz />} />
          <Route path="/admin/agb" element={<PageAGB />} />
          <Route path="*" element={<PageTestimHero version="TestimHero" />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
