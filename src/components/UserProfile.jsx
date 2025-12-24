import { memo } from 'react';
import { Trash2 } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';

// Level 4: UserProfile компонент
const UserProfile = memo(({ user }) => {
  const { theme, removeUser } = useAppContext();

  const handleRemove = () => {
    if (window.confirm(`Ви впевнені, що хочете видалити користувача ${user.name}?`)) {
      removeUser(user.id);
    }
  };

  return (
    <div className="flex justify-end">
      <button
        onClick={handleRemove}
        className={`p-2 rounded-md transition-colors hover:bg-red-100 hover:text-red-600 ${
          theme === 'dark'
            ? 'text-gray-400 hover:bg-red-900 hover:text-red-400'
            : 'text-gray-500'
        }`}
        aria-label={`Видалити ${user.name}`}
        title={`Видалити ${user.name}`}
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
});

UserProfile.displayName = 'UserProfile';

export default UserProfile;
