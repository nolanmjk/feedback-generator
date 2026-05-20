import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('feedback_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [studentNames, setStudentNames] = useState(() => {
    try {
      const saved = localStorage.getItem('saved_students');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  function saveToHistory(entry) {
    const newEntry = { ...entry, id: Date.now().toString(), createdAt: Date.now() };
    const updated = [newEntry, ...history];
    setHistory(updated);
    localStorage.setItem('feedback_history', JSON.stringify(updated));
  }

  function deleteFromHistory(id) {
    const updated = history.filter(h => h.id !== id);
    setHistory(updated);
    localStorage.setItem('feedback_history', JSON.stringify(updated));
  }

  function addStudentName(name) {
    if (!name || studentNames.includes(name)) return;
    const updated = [name, ...studentNames];
    setStudentNames(updated);
    localStorage.setItem('saved_students', JSON.stringify(updated));
  }

  function deleteStudentName(name) {
    const updated = studentNames.filter(n => n !== name);
    setStudentNames(updated);
    localStorage.setItem('saved_students', JSON.stringify(updated));
  }

  return (
    <AppContext.Provider value={{ history, saveToHistory, deleteFromHistory, studentNames, addStudentName, deleteStudentName }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
