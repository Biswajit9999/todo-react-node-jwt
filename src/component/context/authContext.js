import { createContext, useState } from 'react';
import { saveSession, clearSession } from '../../api';

export const Auth = createContext();

// on page refresh, rebuild the user from what's saved in localStorage
const getStoredUser = () => {
  const token = localStorage.getItem('token');
  const name = localStorage.getItem('name');
  return token ? { token, name } : null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);

  const login = ({ token, name }) => {
    saveSession({ token, name }); // saves to localStorage
    setUser({ token, name });     // updates the UI immediately
  };

  const logout = () => {
    clearSession();
    setUser(null);
  };

  return (
    <Auth.Provider value={{ user, login, logout }}>
      {children}
    </Auth.Provider>
  );
};