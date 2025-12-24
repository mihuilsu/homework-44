import { useState } from 'react';
import { AppContext } from './AppContext';

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Олена Коваленко',
      email: 'olena.kovalenko@example.com',
      role: 'Frontend Developer',
      location: 'Київ, Україна',
      avatar: '👩‍💻'
    }
  ]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const addUser = (user) => {
    setUsers(prev => [...prev, { ...user, id: Date.now() }]);
  };

  const removeUser = (id) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  return (
    <AppContext.Provider value={{ users, theme, toggleTheme, addUser, removeUser }}>
      {children}
    </AppContext.Provider>
  );
};
