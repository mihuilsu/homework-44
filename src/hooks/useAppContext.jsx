import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

// Custom hook для використання контексту
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};