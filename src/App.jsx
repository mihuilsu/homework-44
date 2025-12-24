import { AppProvider } from './context/AppProvider';
import { useAppContext } from './hooks/useAppContext';
import Header from './components/Header';
import AddUserForm from './components/AddUserForm';
import UserList from './components/UserList';

// Внутрішній компонент з доступом до контексту
const AppContent = () => {
  const { theme } = useAppContext();
  
  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      <Header />
      
      <main className="max-w-6xl mx-auto px-6 py-8">
        <AddUserForm />
        <UserList />
      </main>
      
      <footer className={`mt-16 py-6 text-center text-sm ${
        theme === 'dark' ? 'text-gray-500' : 'text-gray-600'
      }`}>
        <p>React Context API Demo • Дані передаються через 4 рівні компонентів без props drilling</p>
      </footer>
    </div>
  );
};

// Головний App компонент
const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;