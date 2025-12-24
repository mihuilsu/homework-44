import { memo } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import UserCard from './UserCard';

// Level 2: UserList компонент
const UserList = memo(() => {
  const { users, theme } = useAppContext();
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
});

UserList.displayName = 'UserList';

export default UserList;