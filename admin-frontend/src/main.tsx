import { createRoot } from 'react-dom/client'
import './index.css'
import './ui/admin/admin.css'
import './ui/admin/admin-forms.css'
import AllRoutes from "./routes/index";
import { BrowserRouter } from "react-router";
import { HeroUIProvider } from "@heroui/react";
import { AuthProvider } from './context/AuthProvider';
import ErrorBoundary from './ui/admin/ErrorBoundary';

// a build file that no longer exists (old tab after a deploy): reload once
window.addEventListener('vite:preloadError', () => {
  if (!sessionStorage.getItem('ppa-chunk-reload')) { sessionStorage.setItem('ppa-chunk-reload', '1'); window.location.reload(); }
});

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
  <AuthProvider>
    <HeroUIProvider>
      <BrowserRouter>
        <AllRoutes />
      </BrowserRouter>
    </HeroUIProvider>
  </AuthProvider>
  </ErrorBoundary>
  ,
)
