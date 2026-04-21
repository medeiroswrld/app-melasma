import React, { useState, useEffect, useRef } from 'react';
import { Camera, Image as ImageIcon, Plus } from 'lucide-react';
import { getLang } from '../data/lang';

export default function Progress({ currentDay, lang, getPhotos, savePhoto }) {
  const [photos, setPhotos] = useState([]);
  const fileInputRef = useRef(null);
  const [uploadingForDay, setUploadingForDay] = useState(null);

  useEffect(() => {
    if (getPhotos) {
      setPhotos(getPhotos());
    }
  }, [getPhotos]);

  const handleUploadClick = (dayTarget) => {
    setUploadingForDay(dayTarget);
    fileInputRef.current.click();
  };

  const processAndCompressImage = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Max dimensions logic to save local storage quota
          const max_size = 600; 
          if (width > height) {
            if (width > max_size) {
              height *= max_size / width;
              width = max_size;
            }
          } else {
            if (height > max_size) {
              width *= max_size / height;
              height = max_size;
            }
          }

          canvas.width = Math.round(width);
          canvas.height = Math.round(height);

          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          // Compress to JPEG with 0.5 quality to get a very light base64 string
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.5);
          resolve(compressedBase64);
        };
      };
    });
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const base64 = await processAndCompressImage(file);
    if (savePhoto) {
      savePhoto(uploadingForDay, base64);
      setPhotos(getPhotos()); // Refresh state
    }
  };

  const photoDay1 = photos.find(p => p.day === 1);
  const photoCurrent = photos.find(p => p.day === currentDay);
  const historicPhotos = photos.filter(p => p.day !== 1 && p.day !== currentDay).sort((a,b) => b.day - a.day); // newest first

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '20px' }}>
      <h1 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Tu Progreso</h1>
      <p style={{ color: 'var(--color-text-light)', marginBottom: '24px', fontSize: '0.95rem' }}>
        {getLang(lang, 'progressNote')}
      </p>

      <input 
        type="file" 
        accept="image/*" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        style={{ display: 'none' }} 
      />

      <div className="card" style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Registro Fotográfico</h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', marginBottom: '16px' }}>
          Las fotos se comprimen y guardan sólo en tu celular para asegurar tu privacidad.
        </p>
        
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
          {/* Day 1 - Antes */}
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '0.9rem', textAlign: 'center', marginBottom: '8px', color: 'var(--color-text)' }}>Día 1 (Antes)</h3>
            <div 
              onClick={() => handleUploadClick(1)}
              style={{ 
                aspectRatio: '3/4', 
                background: photoDay1 ? `url(${photoDay1.img}) center/cover` : 'var(--color-bg)', 
                borderRadius: '12px',
                border: photoDay1 ? 'none' : '2px dashed #cbd5e1',
                boxShadow: photoDay1 ? 'var(--shadow-sm)' : 'none',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', position: 'relative', overflow: 'hidden'
              }}
            >
              {!photoDay1 && (
                <>
                  <Camera color="var(--color-text-light)" style={{ marginBottom: '8px' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', textAlign: 'center', padding: '0 8px' }}>Tocar para subir</span>
                </>
              )}
            </div>
          </div>

          {/* Current Day - Después */}
          <div style={{ flex: 1 }}>
             <h3 style={{ fontSize: '0.9rem', textAlign: 'center', marginBottom: '8px', color: 'var(--color-text)' }}>Día {currentDay} (Hoy)</h3>
            <div 
              onClick={() => handleUploadClick(currentDay)}
              style={{ 
                aspectRatio: '3/4', 
                background: photoCurrent ? `url(${photoCurrent.img}) center/cover` : 'var(--color-bg)', 
                borderRadius: '12px',
                border: photoCurrent ? 'none' : '2px dashed #cbd5e1',
                boxShadow: photoCurrent ? 'var(--shadow-sm)' : 'none',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', position: 'relative', overflow: 'hidden'
              }}
            >
              {!photoCurrent && (
                <>
                  <ImageIcon color="var(--color-text-light)" style={{ marginBottom: '8px' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', textAlign: 'center', padding: '0 8px' }}>Subir foto de hoy</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Historic Gallery Wrapper */}
        {historicPhotos.length > 0 && (
          <div>
            <h3 style={{ fontSize: '1rem', marginBottom: '12px' }}>Historial del Progreso</h3>
            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '12px' }}>
              {historicPhotos.map(photo => (
                <div key={photo.day} style={{ flexShrink: 0, width: '80px' }}>
                  <div style={{ 
                    width: '80px', height: '80px', borderRadius: '8px', 
                    background: `url(${photo.img}) center/cover`, 
                    boxShadow: 'var(--shadow-sm)' 
                  }}></div>
                  <p style={{ textAlign: 'center', fontSize: '0.75rem', marginTop: '6px', color: 'var(--color-text-light)' }}>Día {photo.day}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
