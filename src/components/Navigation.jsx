import React from 'react';
import { Home, ListOrdered, BookOpen, LineChart, Users } from 'lucide-react';

export default function Navigation({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'inicio', icon: <Home size={22} />, label: 'Início' },
    { id: 'protocolo', icon: <ListOrdered size={22} />, label: 'Protocolo' },
    { id: 'biblioteca', icon: <BookOpen size={22} />, label: 'Biblioteca' },
    { id: 'progreso', icon: <LineChart size={22} />, label: 'Progreso' },
    { id: 'comunidad', icon: <Users size={22} />, label: 'Comunidad' },
  ];

  return (
    <div className="bottom-nav">
      {navItems.map((item) => (
        <a 
          key={item.id} 
          className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            setActiveTab(item.id);
          }}
        >
          <div className="icon-wrapper">
            {item.icon}
          </div>
          <span>{item.label}</span>
        </a>
      ))}
    </div>
  );
}
