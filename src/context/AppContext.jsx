import React, { createContext, useState, useContext, useEffect } from 'react';
import { mockUser } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);

  // Mock checking session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('ifa_user');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed);
      setFavorites(parsed.savedSigns || []);
      setHistory(parsed.readingHistory || []);
    }
  }, []);

  const login = (email, password) => {
    // Mock login logic
    const loggedInUser = { ...mockUser, email };
    setUser(loggedInUser);
    setFavorites(loggedInUser.savedSigns);
    setHistory(loggedInUser.readingHistory);
    localStorage.setItem('ifa_user', JSON.stringify(loggedInUser));
  };

  const logout = () => {
    setUser(null);
    setFavorites([]);
    setHistory([]);
    localStorage.removeItem('ifa_user');
  };

  const toggleFavorite = (signId) => {
    setFavorites(prev => {
      const newFavs = prev.includes(signId) ? prev.filter(id => id !== signId) : [...prev, signId];
      if (user) {
        const updatedUser = { ...user, savedSigns: newFavs };
        setUser(updatedUser);
        localStorage.setItem('ifa_user', JSON.stringify(updatedUser));
      }
      return newFavs;
    });
  };

  const addToHistory = (signId) => {
    setHistory(prev => {
      const newHistory = [signId, ...prev.filter(id => id !== signId)].slice(0, 20); // Keep last 20
      if (user) {
        const updatedUser = { ...user, readingHistory: newHistory };
        setUser(updatedUser);
        localStorage.setItem('ifa_user', JSON.stringify(updatedUser));
      }
      return newHistory;
    });
  };
  
  const upgradeToPremium = () => {
    if (user) {
      const updatedUser = { ...user, membershipStatus: 'premium' };
      setUser(updatedUser);
      localStorage.setItem('ifa_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      favorites,
      history,
      login,
      logout,
      toggleFavorite,
      addToHistory,
      upgradeToPremium
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
