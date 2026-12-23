/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useState, useEffect } from 'react';
import LandingPageV2 from './components/LandingPageV2';
const Dashboard = lazy(() => import('./components/Dashboard'));

export default function App() {
  const [page, setPage] = useState(window.location.hash);


  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      setPage(hash);
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  useEffect(() => {
    if (/^#(formulario|obrigado)([?]|$)/.test(page)) {
      window.history.replaceState(null, '', '#formas-de-aplicacao');
      setPage('#formas-de-aplicacao');
    } else if (page.startsWith('#') && !page.startsWith('#dashboard')) {
      document.getElementById(page.slice(1))?.scrollIntoView();
    }
  }, [page]);

  const renderPage = () => {
    if (page.startsWith('#dashboard')) return <Dashboard />;
    // V2 é a página padrão agora
    return <LandingPageV2 />;
  };

  return <main><Suspense fallback={<p role="status" className="p-8">Carregando…</p>}>{renderPage()}</Suspense></main>;
}
