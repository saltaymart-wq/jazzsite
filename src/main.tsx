import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { registerSW } from 'virtual:pwa-register';

// Register Service Worker for seamless offline capability
registerSW({
  immediate: true,
  onNeedRefresh() {
    // Automatically activate new service worker
    window.location.reload();
  },
  onOfflineReady() {
    console.log('SaqibStudio: App ready to work 100% offline');
  },
});

createRoot(document.getElementById('root')!).render(<App />);
