import React, { useState } from 'react';
import { Book, Coffee, Sunrise, Sparkles, AlertTriangle, ChevronRight, ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Import raw markdown files using Vite's ?raw suffix
import cap1 from '../ebooks_es/Capitulo-1-Los-Tes-de-la-Desintoxicacion.md?raw';
import cap2 from '../ebooks_es/Capitulo-2-Protocolo-de-30-Dias.md?raw';
import cap3 from '../ebooks_es/Capitulo-3-Rutina-Diaria.md?raw';
import cap4 from '../ebooks_es/Capitulo-4-Contraindicaciones.md?raw';
import cremas from '../ebooks_es/Cremas-Naturales.md?raw';

export default function Library({ openBookId, setOpenBookId }) {
  const [selectedBook, setSelectedBook] = useState(null);

  const categories = [
    { id: 1, title: 'Los Tés de Desintoxicación', icon: <Coffee />, color: '#e2bca1', content: cap1 },
    { id: 2, title: 'Protocolo de 30 Días', icon: <Book />, color: 'var(--color-primary)', content: cap2 },
    { id: 3, title: 'Rutina Diaria', icon: <Sunrise />, color: '#f59e0b', content: cap3 },
    { id: 4, title: 'Cremas Naturales', icon: <Sparkles />, color: '#ec4899', content: cremas },
    { id: 5, title: 'Cuidados y Contraindicaciones', icon: <AlertTriangle />, color: '#ef4444', content: cap4 },
  ];

  React.useEffect(() => {
    if (openBookId) {
      const book = categories.find(c => c.id === openBookId);
      if (book) setSelectedBook(book);
    } else {
      setSelectedBook(null);
    }
  }, [openBookId]);

  if (selectedBook) {
    return (
      <div className="animate-fade-in" style={{ paddingBottom: '20px' }}>
        <button 
          onClick={() => {
            setSelectedBook(null);
            if (setOpenBookId) setOpenBookId(null);
          }}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: 'none', border: 'none',
            color: 'var(--color-text-light)',
            fontWeight: 500, fontSize: '1rem',
            cursor: 'pointer',
            padding: '8px 0',
            marginBottom: '16px'
          }}
        >
          <ArrowLeft size={20} /> Volver a la Biblioteca
        </button>

        <div className="card markdown-body" style={{ padding: '24px', overflow: 'hidden' }}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {selectedBook.content}
          </ReactMarkdown>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '20px' }}>
      <h1 style={{ fontSize: '1.4rem', marginBottom: '20px' }}>Biblioteca</h1>
      <p style={{ color: 'var(--color-text-light)', marginBottom: '24px', fontSize: '0.95rem' }}>
        Toca en cualquier categoría para leer los capítulos. Texto ligero y fácil de leer.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {categories.map((cat) => (
          <div 
            key={cat.id} 
            className="card" 
            onClick={() => {
              setSelectedBook(cat);
              if (setOpenBookId) setOpenBookId(cat.id);
            }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', margin: '0 0 12px 0', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ 
                width: '48px', height: '48px', 
                borderRadius: '12px', 
                background: `${cat.color}15`, 
                color: cat.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {cat.icon}
              </div>
              <span style={{ fontWeight: 500, fontSize: '1.05rem' }}>{cat.title}</span>
            </div>
            <ChevronRight color="var(--color-text-light)" />
          </div>
        ))}
      </div>
    </div>
  );
}
