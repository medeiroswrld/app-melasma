import { useState, useEffect } from 'react';

export function useProtocol() {
  const [userEmail, setUserEmail] = useState(null);
  const [currentDay, setCurrentDay] = useState(1);
  const [isReady, setIsReady] = useState(false);

  // Initialize from LocalStorage on mount
  useEffect(() => {
    const email = localStorage.getItem('melasma_user_email');
    if (email) {
      setUserEmail(email);
      calculateAndSetDay(email);
    }
    setIsReady(true);
  }, []);

  const calculateAndSetDay = (email) => {
    const startDateRaw = localStorage.getItem(`melasma_start_date_${email}`);
    if (!startDateRaw) return;

    const startDate = new Date(startDateRaw);
    const now = new Date();
    
    // Normalize to midnight to avoid hour differences messing up the day count
    startDate.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);

    const diffTime = Math.abs(now - startDate);
    // Use Math.round to protect against 23-hour days caused by Daylight Saving Time bounds
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24)) + 1; // Day 1 is the start day

    const calculatedDay = diffDays > 30 ? 30 : diffDays;
    setCurrentDay(calculatedDay);
  };

  const login = (email) => {
    const cleanEmail = email.toLowerCase().trim();
    localStorage.setItem('melasma_user_email', cleanEmail);
    setUserEmail(cleanEmail);

    // If it's a new user, save the start date
    if (!localStorage.getItem(`melasma_start_date_${cleanEmail}`)) {
      localStorage.setItem(`melasma_start_date_${cleanEmail}`, new Date().toISOString());
    }

    calculateAndSetDay(cleanEmail);
  };

  const logout = () => {
    localStorage.removeItem('melasma_user_email');
    setUserEmail(null);
    setCurrentDay(1);
  };

  const restartProtocol = () => {
    if (!userEmail) return;
    
    // Delete checklist history for this user
    for (let i = 1; i <= 30; i++) {
      localStorage.removeItem(`melasma_checklist_${userEmail}_day_${i}`);
    }

    // Delete photos history
    localStorage.removeItem(`melasma_photos_${userEmail}`);

    // Reset start date to today
    localStorage.setItem(`melasma_start_date_${userEmail}`, new Date().toISOString());
    setCurrentDay(1);
  };

  const getChecklistForDay = (day) => {
    if (!userEmail) return {};
    const data = localStorage.getItem(`melasma_checklist_${userEmail}_day_${day}`);
    return data ? JSON.parse(data) : {};
  };

  const saveChecklistForDay = (day, checklistData) => {
    if (!userEmail) return;
    localStorage.setItem(`melasma_checklist_${userEmail}_day_${day}`, JSON.stringify(checklistData));
  };

  // PHOTO GALLERY METHODS
  const getPhotos = () => {
    if (!userEmail) return [];
    const data = localStorage.getItem(`melasma_photos_${userEmail}`);
    return data ? JSON.parse(data) : [];
  };

  const savePhoto = (day, base64) => {
    if (!userEmail) return;
    const existing = getPhotos();
    // check if day already exists, if so overwrite
    const index = existing.findIndex(p => p.day === day);
    if (index >= 0) {
      existing[index].img = base64;
    } else {
      existing.push({ day, img: base64 });
    }
    // Sort by day descending or ascending
    existing.sort((a, b) => a.day - b.day);
    
    localStorage.setItem(`melasma_photos_${userEmail}`, JSON.stringify(existing));
  };

  return {
    isReady,
    userEmail,
    currentDay,
    login,
    logout,
    restartProtocol,
    getChecklistForDay,
    saveChecklistForDay,
    getPhotos,
    savePhoto
  };
}
