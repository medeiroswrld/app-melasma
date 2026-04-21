import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Flame, Sparkles, Sun, Coffee, Droplet, Moon } from 'lucide-react';
import { getLang } from '../data/lang';

export default function Dashboard({ userEmail, currentDay, consecutiveDays, lang, onLogout, onRestart, getChecklist, saveChecklist }) {
  const [checklist, setChecklist] = useState({});
  const [progress, setProgress] = useState(0);

  const getPhaseInfo = (day) => {
    if (day <= 10) return { title: "Fase 1", desc: getLang(lang, 'phase1Desc'), name: "Limpieza Interna", phaseNum: 1 };
    if (day <= 20) return { title: "Fase 2", desc: getLang(lang, 'phase2Desc'), name: "Soporte Interno", phaseNum: 2 };
    return { title: "Fase 3", desc: getLang(lang, 'phase3Desc'), name: "Equilibrio Profundo", phaseNum: 3 };
  };

  const phase = getPhaseInfo(currentDay);

  const getChecklistItems = (phaseNum) => {
    const items = [
      { id: 'sunscreen', label: 'Protector solar (incluso en casa)', group: 'Mañana', icon: <Sun size={16} /> },
      { id: 'water_morning', label: '1 vaso grande de agua al despertar', group: 'Mañana', icon: <Droplet size={16} /> },
      { id: 'sun_light', label: 'Sol suave 5-10 min (Antes 9am)', group: 'Mañana', icon: <Sun size={16} /> },
      
      { id: 'tea_base_1', label: `${getLang(lang, 'takeTea')} Cangorosa (Antes del almuerzo)`, group: 'Tés', icon: <Coffee size={16} /> },
      { id: 'tea_base_2', label: `${getLang(lang, 'takeTea')} Cangorosa (Después del almuerzo)`, group: 'Tés', icon: <Coffee size={16} /> },
    ];

    if (phaseNum === 2) {
      items.push({ id: 'tea_add_ajo', label: `${getLang(lang, 'takeTea')} de Ajo (Mañana o Noche)`, group: 'Tés', icon: <Coffee size={16} /> });
    } else if (phaseNum === 3) {
      items.push({ id: 'tea_add_altern', label: `${getLang(lang, 'takeTea')} de Ajo O Cilantro (Alternar)`, group: 'Tés', icon: <Coffee size={16} /> });
    }

    items.push(
      { id: 'diet', label: 'Evitar azúcar, fritos y procesados', group: 'Durante el Día', icon: <Sparkles size={16} /> },
      { id: 'water_day', label: 'Mantener hidratación (2L de agua)', group: 'Durante el Día', icon: <Droplet size={16} /> },
      
      { id: 'clean_night', label: 'Limpieza suave de la piel', group: 'Noche', icon: <Moon size={16} /> },
      { id: 'calm_night', label: 'Rutina calmante (Respirar / Sin pantallas)', group: 'Noche', icon: <Moon size={16} /> }
    );

    return items;
  };

  const checklistItems = getChecklistItems(phase.phaseNum);

  // Load checklist on mount or day change
  useEffect(() => {
    const saved = getChecklist(currentDay);
    if (saved) {
      setChecklist(saved);
    }
  }, [currentDay, getChecklist]);

  // Check progress
  useEffect(() => {
    const total = checklistItems.length;
    let completed = 0;
    checklistItems.forEach(item => {
      if (checklist[item.id]) completed++;
    });
    setProgress(Math.round((completed / total) * 100));
  }, [checklist, checklistItems]);

  const toggleCheck = (key) => {
    const newChecklist = { ...checklist, [key]: !checklist[key] };
    setChecklist(newChecklist);
    saveChecklist(currentDay, newChecklist);
  };

  const getDynamicMessage = (day) => {
    if (day === 1) return "¡Hoy es tu primer paso! Tu cuerpo empezará a desintoxicarse.";
    if (day <= 3) return "Sabemos que el comienzo exige esfuerzo. Tu cuerpo ya se está desinflamando.";
    if (day <= 7) return "La constancia es magia. Estás limpiando tu organismo desde la raíz.";
    if (day <= 10) return "¡Casi completas la primera fase! Sigue así, vas súper bien.";
    if (day <= 15) return "El hígado está agradeciendo este proceso. Menos toxinas significan mejor piel.";
    if (day <= 20) return "Tu cuerpo ya reconoce el soporte interno. No bajes el ritmo ahora, preciosa.";
    if (day <= 25) return "Entrando a la recta final. El equilibrio interno se empieza a consolidar.";
    if (day < 30) return "¡Mírate! Tan cerca de la meta final. Tu dedicación es admirable.";
    return "¡Lo lograste! 30 días de transformación de adentro hacia afuera.";
  };

  // Group items
  const groupedItems = checklistItems.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '20px' }}>
      {/* Top User Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', background: 'var(--color-bg-card)', padding: '12px 16px', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary-dark)', fontWeight: 'bold' }}>
            {userEmail?.charAt(0).toUpperCase()}
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--color-text)', fontWeight: 500 }}>{userEmail}</span>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => {
            if(window.confirm('¿Seguro que quieres reiniciar al Día 1? Tu historial se borrará.')) onRestart();
          }} style={{ background: 'none', border: 'none', color: 'var(--color-text-light)', fontSize: '0.8rem', cursor: 'pointer', textDecoration: 'underline' }}>
            Reiniciar
          </button>
          <button onClick={onLogout} style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '0.8rem', cursor: 'pointer', fontWeight: 500 }}>
            Sair
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '1.4rem' }}>{getLang(lang, 'dashboardGreeting')}</h1>
          <p style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px', color: 'var(--color-primary-dark)', fontWeight: 500 }}>
            <Flame size={18} color="#e2bca1" /> {consecutiveDays} días seguidos
          </p>
        </div>
      </div>

      <div className="card" style={{ background: 'linear-gradient(135deg, var(--color-primary-light), var(--color-primary))', color: 'white' }}>
        <div className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', marginBottom: '12px' }}>
          Día {currentDay} de 30
        </div>
        <h2 style={{ color: 'white', marginBottom: '8px' }}>{phase.title} — {phase.name}</h2>
        <p style={{ color: 'rgba(255,255,255,0.95)', fontSize: '0.95rem', marginBottom: '16px', lineHeight: '1.4' }}>{getDynamicMessage(currentDay)}</p>
        
        <div style={{ background: 'rgba(255,255,255,0.2)', padding: '12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Sparkles size={20} color="#fff" />
          <p style={{ color: 'white', fontSize: '0.85rem', margin: 0 }}>{getLang(lang, 'motivational')}</p>
        </div>
      </div>

      <div style={{ marginTop: '24px' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Rutina Diaria</h3>
        
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', fontWeight: 500 }}>Hoy completaste el {progress}% de tu rutina</span>
          </div>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="checklist">
          {Object.entries(groupedItems).map(([groupName, items]) => (
            <div key={groupName} style={{ marginBottom: '16px' }}>
              <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--color-primary-dark)', marginBottom: '8px', marginLeft: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                {groupName}
              </h4>
              {items.map(item => (
                <div 
                  key={item.id} 
                  className={`checkbox-item ${checklist[item.id] ? 'checked' : ''}`} 
                  onClick={() => toggleCheck(item.id)}
                >
                  {checklist[item.id] ? <CheckCircle2 color="var(--color-primary)" style={{ flexShrink: 0 }} /> : <Circle color="#cbd5e1" style={{ flexShrink: 0 }} />}
                  <span style={{ fontSize: '0.95rem' }}>{item.label}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
