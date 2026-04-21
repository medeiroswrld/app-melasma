import React from 'react';
import { Pickaxe, Lock } from 'lucide-react';
import { getLang } from '../data/lang';

export default function Community({ lang }) {
  return (
    <div className="animate-fade-in" style={{ paddingBottom: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <div style={{ background: 'var(--color-bg-card)', padding: '32px 24px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', width: '100%', border: '1px solid rgba(126, 163, 138, 0.1)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', borderRadius: '50%', background: 'var(--color-primary-light)', color: 'var(--color-primary-dark)', marginBottom: '20px' }}>
          <Lock size={32} />
        </div>
        <h1 style={{ fontSize: '1.4rem', marginBottom: '12px', color: 'var(--color-primary-dark)' }}>Comunidad en Construcción</h1>
        <p style={{ color: 'var(--color-text-light)', fontSize: '1rem', lineHeight: '1.5' }}>
          Estamos preparando un espacio increíble y seguro para que compartas tu progreso y evolución con otras mujeres de nuestra comunidad.
        </p>
        
        <div style={{ background: 'var(--color-bg)', padding: '16px', borderRadius: '12px', marginTop: '24px', display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
          <Pickaxe size={20} color="var(--color-primary-dark)" />
          <span style={{ fontWeight: 500, color: 'var(--color-primary-dark)' }}>¡Próximamente disponible!</span>
        </div>
      </div>
    </div>
  );
}
