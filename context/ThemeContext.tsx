'use client';

import React, { createContext, useContext, useLayoutEffect, useState } from 'react';

interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const applyTheme = (newTheme: 'light' | 'dark') => {
  const html = document.documentElement;
  
  console.log('Applying theme:', newTheme);
  
  if (newTheme === 'dark') {
    html.classList.add('dark');
    html.style.backgroundColor = '#0f172a';
    html.style.color = '#f1f5f9';
  } else {
    html.classList.remove('dark');
    html.style.backgroundColor = '#ffffff';
    html.style.color = '#171717';
  }
  
  localStorage.setItem('theme', newTheme);
  console.log('Theme saved to localStorage:', newTheme);
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    // Run synchronously before browser paint
    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = saved || (prefersDark ? 'dark' : 'light');
    
    console.log('Initializing theme:', initialTheme);
    setTheme(initialTheme);
    applyTheme(initialTheme);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme((prevTheme) => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      console.log('Toggle: changing from', prevTheme, 'to', newTheme);
      applyTheme(newTheme);
      return newTheme;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
