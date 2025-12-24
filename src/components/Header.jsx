import { memo } from 'react';
import { Users, Moon, Sun } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';

// Level 1: Header компонент
const Header = memo(() => {
  const { theme, toggleTheme, users } = useAppContext();
  
  return (
    <header className={`${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} border-b transition-colors duration-300`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Users className="w-8 h-8 text-blue-500" />
          <div>
            <h1 className="text-2xl font-bold">Context API Demo</h1>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {users.length} користувачів у системі
            </p>
          </div>
        </div>
        <button
          onClick={toggleTheme}
          className={`p-3 rounded-full transition-all hover:scale-110 ${
            theme === 'dark' 
              ? 'bg-gray-700 hover:bg-gray-600' 
              : 'bg-gray-100 hover:bg-gray-200'
          }`}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
});

Header.displayName = 'Header';

export default Header;