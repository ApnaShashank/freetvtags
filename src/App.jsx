import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';

const DirectoryPage = lazy(() =>
  import('./pages/DirectoryPage').then((m) => ({ default: m.DirectoryPage }))
);
const DetailPage = lazy(() =>
  import('./pages/DetailPage').then((m) => ({ default: m.DetailPage }))
);
const FreeToolsGridPage = lazy(() =>
  import('./pages/FreeToolsPage').then((m) => ({ default: m.FreeToolsGridPage }))
);
const FreeToolDetailPage = lazy(() =>
  import('./pages/FreeToolsPage').then((m) => ({ default: m.FreeToolDetailPage }))
);
const GuidesListPage = lazy(() =>
  import('./pages/GuidesAndTrustPages').then((m) => ({ default: m.GuidesListPage }))
);
const GuideDetailPage = lazy(() =>
  import('./pages/GuidesAndTrustPages').then((m) => ({ default: m.GuideDetailPage }))
);
const TrustPage = lazy(() =>
  import('./pages/GuidesAndTrustPages').then((m) => ({ default: m.TrustPage }))
);

function getHashPath() {
  const h = window.location.hash.replace(/^#/, '');
  return h || '/';
}

export default function App() {
  const [path, setPath] = useState(getHashPath);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onHash = () => {
      setPath(getHashPath());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (nextPath) => {
    window.location.hash = nextPath;
  };

  const renderPage = () => {
    if (path === '/' || path === '') {
      return <HomePage navigate={navigate} />;
    }
    if (path === '/earning') {
      return <DirectoryPage kind="platform" navigate={navigate} />;
    }
    if (path.startsWith('/earning/')) {
      return <DetailPage kind="platform" slug={path.replace('/earning/', '')} navigate={navigate} />;
    }
    if (path === '/ai-tools') {
      return <DirectoryPage kind="ai-tool" navigate={navigate} />;
    }
    if (path.startsWith('/ai-tools/')) {
      return <DetailPage kind="ai-tool" slug={path.replace('/ai-tools/', '')} navigate={navigate} />;
    }
    if (path === '/free-tools') {
      return <FreeToolsGridPage navigate={navigate} />;
    }
    if (path.startsWith('/free-tools/')) {
      return <FreeToolDetailPage slug={path.replace('/free-tools/', '')} navigate={navigate} />;
    }
    if (path === '/guides') {
      return <GuidesListPage navigate={navigate} />;
    }
    if (path.startsWith('/guides/')) {
      return <GuideDetailPage slug={path.replace('/guides/', '')} navigate={navigate} />;
    }
    if (['/about', '/contact', '/privacy', '/disclaimer', '/terms'].includes(path)) {
      return <TrustPage page={path.slice(1)} navigate={navigate} />;
    }
    return <HomePage navigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#0F172A]">
      <Navbar
        currentPath={path}
        navigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="py-20 text-center font-extrabold text-sm text-[#0F172A]">
              Loading...
            </div>
          }
        >
          {renderPage()}
        </Suspense>
      </main>

      <Footer navigate={navigate} />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        navigate={navigate}
      />
    </div>
  );
}
