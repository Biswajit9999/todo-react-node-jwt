import { createContext, useState,useEffect } from 'react';

export const Theme = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(()=>localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () =>{
    setTheme((prev) => {
    const next = prev === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', next);
    return next;
  });}

  return (
    <Theme.Provider value={{ theme, toggleTheme }}>
      {children}
    </Theme.Provider>
  );
};