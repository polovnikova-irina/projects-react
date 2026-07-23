import { useState } from 'react';
import Modal from '../Modal/Modal.jsx';
import './tasks.css';
import TaskItem from './TaskItem.jsx';
import TaskTabs from './TaskTabs.jsx';
import { getFilteredTasks } from './tasks.utils.js';
import TaskForm from './TaskForm.jsx';

function Tasks({ tasks, setTasks, selectedTaskId, setSelectedTaskId }) {
  const [newTaskName, setNewTaskName] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [openModal, setOpenModal] = useState(false);
  const [editTaskName, setEditTaskName] = useState('');
  const [editTaskDescription, setEditTaskDescription] = useState('');
  const [editingTaskId, setEditingTaskId] = useState(null);

  const handleTaskChange = (e) => {
    setNewTaskName(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTaskName.trim()) {
      return;
    }
    const taskData = { id: Date.now(), name: newTaskName, description: '', completed: false };
    setTasks((prev) => [...prev, taskData]);
    setNewTaskName('');
  };

  const updateStatusTask = (id) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
  };

  const filteredTasks = getFilteredTasks(tasks, activeTab);

  const handleEditTask = (task) => {
    setEditingTaskId(task.id);
    setEditTaskName(task.name);
    setEditTaskDescription(task.description || '');
    setOpenModal(true);
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));

    if (id === selectedTaskId) {
      setSelectedTaskId(null);
    }
  };

  const handleSave = () => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === editingTaskId
          ? {
              ...task,
              name: editTaskName,
              description: editTaskDescription,
            }
          : task,
      ),
    );

    setOpenModal(false);
  };

  const handleSelectedTask = (id) => {
    setSelectedTaskId(id);
  };

  return (
    <>
      <form className="tasks" onSubmit={handleSubmit}>
        <h5 className="tasks__title">Задачи</h5>

        <TaskForm value={newTaskName} onChange={handleTaskChange} disabled={!newTaskName.trim()} />

        <TaskTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {filteredTasks.length > 0 ? (
          <ul className="tasks__list">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                updateStatusTask={updateStatusTask}
                handleEditTask={handleEditTask}
                handleDeleteTask={handleDeleteTask}
                onSelectTask={handleSelectedTask}
                selectedTaskId={selectedTaskId}
              />
            ))}
          </ul>
        ) : (
          <h4 className="tasks__empty">Нет задач</h4>
        )}
      </form>

      {openModal && (
        <Modal
          name={editTaskName}
          description={editTaskDescription}
          handleChangeName={(e) => setEditTaskName(e.target.value)}
          handleChangeDescription={(e) => setEditTaskDescription(e.target.value)}
          handleSave={handleSave}
          handleCancel={() => setOpenModal(false)}
        />
      )}
    </>
  );
}

export default Tasks;
