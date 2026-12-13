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
    if (installEvent) {
      await installEvent.prompt();
      const choice = await installEvent.userChoice;
      if (choice?.outcome === 'accepted') setInstalled(true);
      setInstallEvent(null);
      return;
    }
    const isAppleMobile = /iphone|ipad|ipod/i.test(navigator.userAgent);
    window.alert(isAppleMobile
      ? 'To install Chebukwabi JS: tap the Share button in Safari, then choose “Add to Home Screen”.'
      : 'To install Chebukwabi JS: open your browser menu (⋮ or ⋯) and choose “Install app” or “Add to Home screen”.');
  };

  if (installed) return null;
  return <section aria-label="Install Chebukwabi JS app" style={{background:'#0A1F14',color:'#fff',padding:'24px 16px',textAlign:'center',borderTop:'3px solid #F2B705'}}>
    <div style={{maxWidth:900,margin:'0 auto'}}>
      <strong style={{display:'block',fontSize:20,letterSpacing:'.04em'}}>TAKE CHEBUKWABI JS WITH YOU</strong>
      <p style={{margin:'7px 0 14px',color:'#ffffffcc',fontSize:14}}>Install the club portal on your phone for quick access to fixtures, results, news and team updates.</p>
      <button onClick={install} aria-label="Install Chebukwabi JS app"
        style={{background:'#F2B705',color:'#0A1F14',border:0,borderRadius:999,padding:'12px 24px',fontWeight:900,cursor:'pointer'}}>
        ⬇ INSTALL APP
      </button>
    </div>
  </section>;
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode><><App /><InstallAppPrompt /></></React.StrictMode>
);
