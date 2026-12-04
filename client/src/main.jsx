import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { LangProvider } from './context/LangContext.jsx';
import { StoreProvider } from './context/StoreContext.jsx';
import { fetchContent } from './api.js';
import { applyContent } from './lib/content.js';
import './styles.css';

// Keep hash navigation for the downloadable HTML and existing bookmarked URLs.
// Force fresh asset hashes on redeploy (Cloudflare cache fix).
const Router = location.protocol === 'file:' || location.hash.startsWith('#/') ? HashRouter : BrowserRouter;

async function boot() {
  // Load the content the owner published from the admin dashboard before painting the site.
  try { const saved = JSON.parse(localStorage.getItem('mh-published-content') ?? 'null'); if (saved) applyContent(saved); } catch { /* no usable cached content */ }
  try { applyContent(await fetchContent()); } catch { /* retain published content during an outage */ }

  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <Router>
        <LangProvider>
          <StoreProvider>
            <App />
          </StoreProvider>
        </LangProvider>
      </Router>
    </React.StrictMode>
  );
}

boot();
// cache-bust-v2
if (typeof window !== 'undefined') { window.__mhBuildTag = 'v2'; }
