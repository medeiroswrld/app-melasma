import React, { useState } from 'react';
import { Leaf, LogIn } from 'lucide-react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Por favor, ingresa un correo electrónico válido.');
      return;
    }
    onLogin(email);
  };

  return (
    <div className="animate-fade-in" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      minHeight: '100vh', padding: '24px', background: 'var(--color-bg)'
    }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '40px 24px', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '72px', height: '72px', borderRadius: '50%', background: 'var(--color-primary-light)', color: 'var(--color-primary-dark)', marginBottom: '24px' }}>
          <Leaf size={36} />
        </div>
        <h1 style={{ fontSize: '1.6rem', marginBottom: '12px', color: 'var(--color-text)' }}>Bienvenida</h1>
        <p style={{ color: 'var(--color-text-light)', marginBottom: '32px', fontSize: '0.95rem', lineHeight: '1.5' }}>
          Ingresa con tu correo electrónico para continuar tu protocolo natural anti-melasma.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ textAlign: 'left' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 500, color: 'var(--color-text)' }}>Tu correo electrónico</label>
            <input 
              type="email"
              placeholder="tulinda@correo.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              style={{
                width: '100%', padding: '14px 16px', borderRadius: '12px',
                border: error ? '2px solid #ef4444' : '1px solid rgba(126, 163, 138, 0.3)',
                background: 'var(--color-bg)', color: 'var(--color-text)',
                fontSize: '1rem', outline: 'none'
              }}
            />
            {error && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '6px', display: 'block' }}>{error}</span>}
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '8px', padding: '16px' }}>
            <LogIn size={20} />
            Entrar al Protocolo
          </button>
        </form>

        <p style={{ marginTop: '24px', fontSize: '0.8rem', color: 'var(--color-text-light)' }}>
          Tus datos se guardan de forma segura en tu dispositivo. No necesitas contraseña.
        </p>
      </div>
    </div>
  );
}
