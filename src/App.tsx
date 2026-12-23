/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useState, useEffect } from 'react';
import LandingPageV2 from './components/LandingPageV2';
import ThankYouPage from './components/ThankYouPage';
const FormPage = lazy(() => import('./components/FormPage'));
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

  const renderPage = () => {
    if (page.startsWith('#formulario')) return <FormPage />;
    if (page.startsWith('#obrigado')) return <ThankYouPage />;
    if (page.startsWith('#dashboard')) return <Dashboard />;
    // V2 é a página padrão agora
    return <LandingPageV2 />;
  };

  return <main><Suspense fallback={<p role="status" className="p-8">Carregando…</p>}>{renderPage()}</Suspense></main>;
}
