import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { getLang } from '../data/lang';

export default function AlertScreen({ onAccept, lang }) {
  return (
    <div className="alert-overlay animate-fade-in">
      <div className="alert-card">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
          <div style={{ background: '#fee2e2', padding: '16px', borderRadius: '50%', color: '#dc2626' }}>
            <AlertTriangle size={32} />
          </div>
        </div>
        
        <h2>Información Importante</h2>
        <p style={{ marginTop: '8px' }}>Antes de comenzar tu protocolo natural, por favor lee lo siguiente:</p>

        <ul className="alert-list">
          <li>
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>No apto para <strong>embarazadas</strong></span>
          </li>
          <li>
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>No apto para etapa de <strong>lactancia</strong></span>
          </li>
          <li>
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span><strong>No mezclar</strong> los tés simultáneamente</span>
          </li>
          <li>
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>Respetar siempre las <strong>cantidades</strong> indicadas</span>
          </li>
        </ul>

        <button className="btn-primary" onClick={onAccept}>
          {getLang(lang, 'alertAccept')}
        </button>
      </div>
    </div>
  );
}
