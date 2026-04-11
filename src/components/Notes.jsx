import { useState } from 'react';

let nextId = 0;

function Notes() {
  const [name, setName] = useState('');
  const [notes, setNotes] = useState([]);

  function handleChange(e) {
    setName(e.target.value);
  }

  function handeAddNotes() {
    setNotes([{ id: nextId++, name }, ...notes]);
  }

  function handeDeleteNotes(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  return (
    <>
      <input value={name} onChange={handleChange}></input>
      <button onClick={handeAddNotes}>Добавить заметку</button>
      <ul styl>
        {notes.map((note) => (
          <li key={note.id}>
            {note.name}
            <button
              onClick={() => {
                handeDeleteNotes(note.id);
              }}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Notes;
