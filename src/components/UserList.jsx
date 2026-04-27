import { useState } from 'react';

const USERS = [
  { id: 1, name: 'Creola Katherine Johnson', profession: 'Mathematician' },
  { id: 2, name: 'Mario Jos MolinaPasquel Henrquez', profession: 'Chemist' },
  { id: 3, name: 'Mohammad Abdus Salam', profession: 'Physicist' },
  { id: 4, name: 'Percy Lavon Julian', profession: 'Chemist' },
  { id: 5, name: 'Katherine Johnson', profession: 'Programmer' },
  { id: 6, name: 'Jane Johnson', profession: 'Astronaut' },
  { id: 7, name: 'Cael Thas', profession: 'Manager' },
];

function UserList() {
  const [users, setUsers] = useState(USERS);
  const [filter, setFilter] = useState('all');
  const [name, setName] = useState('');
  const [profession, setProfession] = useState('');
  const [nameError, setNameError] = useState('');
  const [professionError, setProfessionError] = useState('');
  const [sortField, setSortField] = useState('name');

  const showUsers =
    filter === 'all' ? users : users.filter((user) => user.profession === filter);

  function validateFields(value, fieldName, min, max) {
    if (value.trim() === '') {
      return `${fieldName} должно быть заполнено`;
    }

    if (value.trim().length < min || value.trim().length > max) {
      return `Длина ${fieldName}  должна быть от ${min} до ${max} символов`;
    }

    if (!/^[A-Za-z\s]+$/.test(value)) {
      return `${fieldName} должно содержать только латиницу`;
    }

    return '';
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nameErrorText = validateFields(name, 'Имя', 2, 40);
    const nameProfessionText = validateFields(profession, 'Профессия', 5, 100);

    setNameError(nameErrorText);
    setProfessionError(nameProfessionText);

    if (nameErrorText || nameProfessionText) {
      return;
    }

    setUsers([...users, { id: users.length, name, profession }]);
    setName('');
    setProfession('');
  }

  function handleChangeName(e) {
    setName(e.target.value);
  }

  function handleChangeProfession(e) {
    setProfession(e.target.value);
  }

  function handleSort() {
    const sortedUsers = [...users].sort((a, b) => {
      if (typeof a[sortField] === 'number') {
        return a[sortField] - b[sortField];
      }
      return a[sortField].localeCompare(b[sortField]);
    });
    setUsers(sortedUsers);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Имя"
          value={name}
          onChange={handleChangeName}
        ></input>
        {nameError && <p style={{ color: 'red' }}>{nameError}</p>}
        <input
          type="text"
          placeholder="Профессия"
          value={profession}
          onChange={handleChangeProfession}
        ></input>
        {professionError && <p style={{ color: 'red' }}>{professionError}</p>}
        <button>Создать</button>
      </form>

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">Все</option>
        <option value="Mathematician">Математики</option>
        <option value="Chemist">Химики</option>
        <option value="Physicist">Физики</option>
        <option value="Programmer">Программисты</option>
        <option value="Astronaut">Астронавты</option>
        <option value="Manager">Менеджеры</option>
      </select>

      <div>
        <select value={sortField} onChange={(e) => setSortField(e.target.value)}>
          <option value="name">Имя</option>
          <option value="profession">Профессия</option>
        </select>

        <button onClick={handleSort}>Сортировать</button>
      </div>

      <ul>
        {showUsers.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </>
  );
}

export default UserList;
