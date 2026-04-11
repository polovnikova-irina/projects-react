import { useState } from 'react';

const usersList = [
  { id: 1, name: 'Creola Katherine' },
  { id: 2, name: 'Mario José' },
  {
    id: 3,
    name: 'Mohammad Abdus',
  },
  { id: 4, name: 'Percy Lavon' },
  { id: 5, name: 'Subrahmanyan' },
];

function UserList() {
  const [users, setUsers] = useState(usersList);
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');

  function handleClick(id, name) {
    setEditingId(id);
    setEditingName(name);
  }

  function handleChange(e) {
    setEditingName(e.target.value);
  }

  function handleSave() {
    const updatedUsers = users.map((user) =>
      user.id === editingId ? { ...user, name: editingName } : user,
    );
    setUsers(updatedUsers);
    setEditingId(null);
    setEditingName('');
  }

  function handleCancel() {
    setEditingId(null);
    setEditingName('');
  }

  return (
    <>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {editingId === user.id ? (
              <input
                value={editingName}
                onChange={handleChange}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSave();
                  }
                  if (e.key === 'Escape') {
                    handleCancel();
                  }
                }}
              />
            ) : (
              <>
                {user.name}
                <button
                  style={{ marginLeft: '20px' }}
                  onClick={() => handleClick(user.id, user.name)}
                >
                  Переименовать
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

export default UserList;
