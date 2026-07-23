function TaskItem({
  task,
  updateStatusTask,
  handleEditTask,
  handleDeleteTask,
  onSelectTask,
  selectedTaskId,
}) {
  return (
    <li className={`tasks__item ${task.completed ? 'tasks__item--completed' : ''}`}>
      <input
        className="tasks__checkbox"
        type="checkbox"
        checked={task.completed}
        onChange={() => updateStatusTask(task.id)}
      />

      <div className="tasks__content">
        <h4 className="tasks__name">{task.name}</h4>
        {task.description && <p className="tasks__description">{task.description}</p>}
        {task.id === selectedTaskId && (
          <p className="tasks__description">Текущая задача для фокуса</p>
        )}
      </div>

      <div className="tasks__actions">
        <button type="button" className="tasks__edit" onClick={() => onSelectTask(task.id)}>
          Фокус
        </button>

        <button type="button" className="tasks__edit" onClick={() => handleEditTask(task)}>
          Редактировать
        </button>

        <button type="button" className="tasks__delete" onClick={() => handleDeleteTask(task.id)}>
          Удалить
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
