import React, { useState, useEffect } from 'react';
import { Globe } from 'lucide-react';
import AlertScreen from './components/AlertScreen';
import Dashboard from './components/Dashboard';
import Protocol from './components/Protocol';
import Library from './components/Library';
import Progress from './components/Progress';
import Community from './components/Community';
import Navigation from './components/Navigation';
import Login from './components/Login';
import { useProtocol } from './hooks/useProtocol';
import { DICTIONARY } from './data/lang';

function App() {
  const { 
    isReady, userEmail, currentDay, 
    login, logout, restartProtocol, 
    getChecklistForDay, saveChecklistForDay,
    getPhotos, savePhoto 
  } = useProtocol();
  const [hasAcceptedAlert, setHasAcceptedAlert] = useState(false);
  const [activeTab, setActiveTab] = useState('inicio');
  const [openBookId, setOpenBookId] = useState(null);
  const [lang, setLang] = useState('MX');

  const consecutiveDays = currentDay; // Simplification for local storage demo
  useEffect(() => {
    const savedAccept = localStorage.getItem('melasma_alert_accepted');
    if (savedAccept) setHasAcceptedAlert(true);
    
    const savedLang = localStorage.getItem('melasma_lang');
    if (savedLang) setLang(savedLang);
  }, []);

  const handleAcceptAlert = () => {
    setHasAcceptedAlert(true);
    localStorage.setItem('melasma_alert_accepted', 'true');
  };

  const handleLangChange = (e) => {
    const newLang = e.target.value;
    setLang(newLang);
    localStorage.setItem('melasma_lang', newLang);
  };

  return (
    <div className="app-container">
      {!isReady && null}
      {isReady && !userEmail && <Login onLogin={login} />}
      {isReady && userEmail && !hasAcceptedAlert && <AlertScreen onAccept={handleAcceptAlert} lang={lang} />}
      
      {isReady && userEmail && hasAcceptedAlert && (
        <>
          {/* Header with Language Selector */}
          <header style={{ 
            padding: '16px 20px', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            background: 'rgba(249, 248, 244, 0.9)',
            backdropFilter: 'blur(10px)',
            position: 'sticky',
            top: 0,
            zIndex: 50
          }}>
            <div style={{ fontWeight: 700, color: 'var(--color-primary-dark)', fontSize: '1.1rem' }}>
              Mi Protocolo
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'white', padding: '6px 12px', borderRadius: '20px', boxShadow: 'var(--shadow-sm)' }}>
              <Globe size={14} color="var(--color-text-light)" />
              <select 
                value={lang} 
                onChange={handleLangChange}
                style={{ 
                  border: 'none', 
                  background: 'transparent', 
                  fontSize: '0.8rem', 
                  fontWeight: 500,
                  color: 'var(--color-text)',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="MX">🇲🇽 Español (MX)</option>
                <option value="CO">🇨🇴 Español (CO)</option>
                <option value="PE">🇵🇪 Español (PE)</option>
              </select>
            </div>
          </header>

          <main className="content-area">
            {activeTab === 'inicio' && 
              <Dashboard 
                userEmail={userEmail}
                currentDay={currentDay} 
                consecutiveDays={consecutiveDays} 
                lang={lang} 
                onLogout={logout}
                onRestart={restartProtocol}
                getChecklist={getChecklistForDay}
                saveChecklist={saveChecklistForDay}
              />
            }
            {activeTab === 'protocolo' && null /* Handled by Nav redirect */}
            {activeTab === 'biblioteca' && <Library openBookId={openBookId} setOpenBookId={setOpenBookId} />}
            {activeTab === 'progreso' && <Progress currentDay={currentDay} lang={lang} getPhotos={getPhotos} savePhoto={savePhoto} />}
            {activeTab === 'comunidad' && <Community lang={lang} />}
          </main>

          <Navigation 
            activeTab={activeTab} 
            setActiveTab={(tab) => {
              if (tab === 'protocolo') {
                setActiveTab('biblioteca');
                setOpenBookId(2); // Automatically open 'Protocolo de 30 Días'
              } else {
                setActiveTab(tab);
                if (tab !== 'biblioteca') {
                  setOpenBookId(null);
                }
              }
            }} 
          />
        </>
      )}
    </div>
  );
}

export default App;
