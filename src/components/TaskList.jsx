import { useState } from 'react';
import './task-list.css';

const tasksList = [
  { id: 1, text: 'Сделать', completed: false },
  { id: 2, text: 'Позвонить', completed: false },
  {
    id: 3,
    text: 'Погулять',
    completed: true,
  },
];

function TaskList() {
  const [tasks, setTasks] = useState(tasksList);

  function handleChange(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => handleChange(task.id)}
          />
          <span className={task.completed ? 'completed' : ''}>{task.text}</span>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
