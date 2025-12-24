import { memo } from 'react';
import { MapPin, Mail } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import UserProfile from './UserProfile';

// Level 3: UserCard компонент
const UserCard = memo(({ user }) => {
  const { theme } = useAppContext();

  return (
    <div className={`${
      theme === 'dark'
        ? 'bg-gray-800 border-gray-700'
        : 'bg-white border-gray-200'
    } border rounded-xl p-6 transition-all duration-300 hover:shadow-xl hover:scale-105`}>
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl">{user.avatar}</div>
        <UserProfile user={user} />
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-semibold">{user.name}</h3>

        <div className="flex items-center gap-2 text-sm">
          <Mail className="w-4 h-4 text-blue-500" />
          <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
            {user.email}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            theme === 'dark'
              ? 'bg-blue-900 text-blue-200'
              : 'bg-blue-100 text-blue-800'
          }`}>
            {user.role}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <MapPin className="w-4 h-4 text-green-500" />
          <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
            {user.location}
          </span>
        </div>
      </div>
    </div>
  );
});

UserCard.displayName = 'UserCard';

export default UserCard;