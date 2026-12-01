import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '../index.css';

function InstallAppPrompt() {
  const [installEvent, setInstallEvent] = useState<any>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event);
    };
    const onInstalled = () => {
      setInstalled(true);
      setInstallEvent(null);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    if (window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone) {
      setInstalled(true);
    }
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(error => {
        console.error('Chebukwabi JS app setup failed:', error);
      });
    }
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
  };

  if (installed || !installEvent) return null;
  return <button onClick={install} aria-label="Install Chebukwabi JS app"
    style={{position:'fixed',right:14,bottom:14,zIndex:9999,background:'#F2B705',color:'#0A1F14',border:0,borderRadius:999,padding:'12px 17px',fontWeight:900,boxShadow:'0 4px 18px #0005'}}>
    Install Chebukwabi JS App
  </button>;
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode><><App /><InstallAppPrompt /></></React.StrictMode>
);
