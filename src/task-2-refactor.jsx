import { useState } from 'react';

const initialUsers = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve'];

export default function UserFilter() {
  const [users] = useState(initialUsers);
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
  };

  const filteredUsers = users.filter((user) =>
    user.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <input value={query} onChange={handleChange} placeholder="Фильтр" />
      <ul>
        {filteredUsers.map((user) => (
          <li key={user}>{user}</li>
        ))}
      </ul>
    </div>
  );
}
