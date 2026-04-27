import { useState } from 'react';
import './to-do-list.css';

let nextId = 3;

function ToDoList() {
  const [tasks, setTasks] = useState([
    { id: 0, value: 'Eat breakfast' },
    { id: 1, value: 'Take a shower' },
    { id: 2, value: 'Walk the dog' },
  ]);
  const [newTask, setNewTask] = useState('');
  const [completedTasks, setCompletedTasks] = useState([]);

  function handleInputChange(e) {
    setNewTask(e.target.value);
  }

  function addTask() {
    if (newTask.trim() !== '') {
      setTasks((prevTasks) => [...prevTasks, { id: nextId++, value: newTask }]);
      setNewTask('');
    }
  }

  function deleteTask(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  }

  function moveTaskUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index - 1]] = [
        updatedTasks[index - 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }

  function moveTaskDown(index) {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = [
        updatedTasks[index + 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }

  function completeTask(id) {
    const task = tasks.find((task) => task.id === id);
    setCompletedTasks((prev) => [...prev, task]);

    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  }

  return (
    <div className="to-do-list">
      <h1>To-Do-List</h1>

      <div>
        <input
          type="text"
          placeholder="Enter a text..."
          value={newTask}
          onChange={handleInputChange}
        />
        <button className="add-button" onClick={addTask}>
          Add
        </button>
      </div>

      <ol>
        {tasks.map(({ value, id }, index) => (
          <li key={id}>
            <span className="text">{value}</span>
            <button className="delete-button" onClick={() => deleteTask(id)}>
              Delete
            </button>
            <button className="move-button" onClick={() => moveTaskUp(index)}>
              UP
            </button>
            <button className="move-button" onClick={() => moveTaskDown(index)}>
              DOWN
            </button>
            <button className="move-button" onClick={() => completeTask(id)}>
              DONE
            </button>
          </li>
        ))}
      </ol>

      <h1>Completed tasks</h1>
      <ol>
        {completedTasks.map(({ value, id }) => (
          <li key={id}>
            <span className="text">{value}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default ToDoList;
