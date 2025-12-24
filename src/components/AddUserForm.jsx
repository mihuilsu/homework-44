import { memo, useState } from 'react';
import { User } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';

// Форма додавання користувача
const AddUserForm = memo(() => {
  const { theme, addUser } = useAppContext();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    location: '',
    avatar: '👤'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      addUser(formData);
      setFormData({
        name: '',
        email: '',
        role: '',
        location: '',
        avatar: '👤'
      });
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className={`${theme === 'dark'
        ? 'bg-gray-800 border-gray-700'
        : 'bg-white border-gray-200'
      } border rounded-xl p-6 mb-8 transition-colors duration-300`}>
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <User className="w-5 h-5 text-blue-500" />
        Додати нового користувача
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Ім'я"
          className={`px-4 py-2 rounded-lg border transition-colors ${theme === 'dark'
              ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
              : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className={`px-4 py-2 rounded-lg border transition-colors ${theme === 'dark'
              ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
              : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
        />

        <input
          type="text"
          name="role"
          value={formData.role}
          onChange={handleChange}
          placeholder="Посада"
          className={`px-4 py-2 rounded-lg border transition-colors ${theme === 'dark'
              ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
              : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
        />

        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Локація"
          className={`px-4 py-2 rounded-lg border transition-colors ${theme === 'dark'
              ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
              : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
        />
      </div>

      <button
        onClick={handleSubmit}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors"
      >
        Додати користувача
      </button>
    </div>
  );
});

AddUserForm.displayName = 'AddUserForm';

export default AddUserForm;