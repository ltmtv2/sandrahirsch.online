import React from 'react';
import { Link } from 'react-router-dom';

export default function PageNotFound() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 flex items-center justify-center px-4">
      <main className="max-w-xl text-center">
        <h1 className="text-3xl sm:text-4xl font-serif font-light text-slate-900 tracking-tight">
          Seite nicht gefunden
        </h1>
        <p className="mt-4 text-slate-600 leading-relaxed">
          Diese Adresse gibt es auf sandrahirsch.online nicht.
        </p>
        <p className="mt-6 text-sm">
          <Link to="/" className="text-purple-700 hover:text-purple-900 underline underline-offset-2">
            Zur Startseite
          </Link>
          {' · '}
          <Link to="/support" className="text-purple-700 hover:text-purple-900 underline underline-offset-2">
            Support
          </Link>
        </p>
      </main>
    </div>
  );
}
