import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext(null);
const palettes = {
  dark: { background: '#0B1410', surface: '#14221B', surface2: '#1B2C23', text: '#F3F7F4', muted: '#9BAEA2', border: '#294236', primary: '#A3E635', primaryText: '#14210D', green: '#4ADE80', red: '#FB7185', input: '#17261E' },
  light: { background: '#F4F7F4', surface: '#FFFFFF', surface2: '#EAF1EB', text: '#14231A', muted: '#68796E', border: '#DCE6DE', primary: '#65A30D', primaryText: '#FFFFFF', green: '#15803D', red: '#E11D48', input: '#F7FAF7' },
};

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('dark');
  useEffect(() => { AsyncStorage.getItem('smartpark-theme').then((saved) => { if (saved === 'dark' || saved === 'light') setMode(saved); }).catch(() => {}); }, []);
  const value = useMemo(() => ({ mode, colors: palettes[mode], toggleTheme: async () => { const next = mode === 'dark' ? 'light' : 'dark'; setMode(next); await AsyncStorage.setItem('smartpark-theme', next); } }), [mode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
export function useTheme() { return useContext(ThemeContext); }
