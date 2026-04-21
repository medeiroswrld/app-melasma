import React, { useState } from 'react';
import { Leaf, Clock, BookOpen, AlertCircle, Droplets, Moon } from 'lucide-react';
import { getLang } from '../data/lang';

export default function Protocol({ lang }) {
  const [activeTab, setActiveTab] = useState(1);

  const getPhaseData = () => {
    switch(activeTab) {
      case 1:
        return {
          title: "Fase 1: Limpieza interna",
          days: "Días 1 a 10",
          desc: "Limpiar tu cuerpo desde adentro. El foco es reducir la inflamación y empezar a regular el intestino para que deje de alimentar el melasma.",
          base: "Té de Cangorosa (Espinheira-santa)",
          add: "Ninguno",
          rule: "Evitar azúcar y procesados",
          ruleIcon: <AlertCircle color="#dc2626" size={20} />
        };
      case 2:
        return {
          title: "Fase 2: Soporte interno",
          days: "Días 11 a 20",
          desc: "Apoyar el hígado y reducir fuertemente la sobrecarga interna para que tu cuerpo filtre toxinas correctamente.",
          base: "Té de Cangorosa (Espinheira-santa)",
          add: "Té de Ajo (mañana o noche)",
          rule: "Beber al menos 2L de agua",
          ruleIcon: <Droplets color="#0ea5e9" size={20} />
        };
      case 3:
        return {
          title: "Fase 3: Equilibrio Profundo",
          days: "Días 21 a 30",
          desc: "Estabilizar todo tu organismo y evitar que el melasma siga siendo estimulado ocultamente.",
          base: "Té de Cangorosa (Espinheira-santa)",
          add: "Alternar Ajo o Cilantro (1 por día)",
          rule: "Priorizar sueño de calidad",
          ruleIcon: <Moon color="#8b5cf6" size={20} />
        };
      default: return null;
    }
  };

  const data = getPhaseData();

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '20px' }}>
      <h1 style={{ fontSize: '1.4rem', marginBottom: '20px' }}>Tu Protocolo</h1>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', overflowX: 'auto', paddingBottom: '4px' }}>
        {[1, 2, 3].map(num => (
          <button 
             key={num}
            onClick={() => setActiveTab(num)}
            style={{
              padding: '10px 16px',
              borderRadius: '20px',
              border: 'none',
              background: activeTab === num ? 'var(--color-primary)' : 'var(--color-bg-card)',
              color: activeTab === num ? 'white' : 'var(--color-text)',
              fontWeight: 500,
              flexShrink: 0,
              boxShadow: activeTab === num ? 'var(--shadow-md)' : 'none',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            Fase {num}
          </button>
        ))}
      </div>

      <div className="card" style={{ padding: '24px' }}>
        <div className="badge" style={{ marginBottom: '12px' }}>{data.days}</div>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>{data.title}</h2>
        
        <p style={{ color: 'var(--color-text-light)', marginBottom: '24px', fontSize: '0.95rem', lineHeight: '1.5' }}>{data.desc}</p>

        <div style={{ background: '#f0f4f1', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
            <Leaf color="var(--color-primary)" />
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', fontWeight: 600, textTransform: 'uppercase' }}>Base principal</p>
              <p style={{ fontWeight: 500 }}>{data.base}</p>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <Leaf color="var(--color-primary-light)" />
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', fontWeight: 600, textTransform: 'uppercase' }}>Complemento</p>
              <p style={{ fontWeight: 500 }}>{data.add}</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--color-bg)', padding: '12px', borderRadius: '12px', marginBottom: '24px' }}>
          {data.ruleIcon}
          <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>Regla de oro: {data.rule}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button className="btn-primary" onClick={() => alert("Consulta la etapa 'Tés' en la biblioteca para ver la preparación completa.")}>
            <BookOpen size={20} />
            Ver preparación
          </button>
          <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }} onClick={() => alert("El té base se toma antes y después del almuerzo.")}>
            <Clock size={20} />
            Recordatorio simple
          </button>
        </div>
      </div>
    </div>
  );
}
