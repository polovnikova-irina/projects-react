// App.jsx
import { useState } from 'react';
import UserList from './UserList';
import FilterForm from './FilterForm';

function Main() {
  const [minAge, setMinAge] = useState(0);

  return (
    <div>
      <h1>Пользователи</h1>
      <FilterForm minAge={minAge} setMinAge={setMinAge} />
      <UserList minAge={minAge} />
    </div>
  );
}

export default Main;
