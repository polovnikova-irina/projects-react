export const getFilteredTasks = (tasks, activeTab) => {
  if (activeTab === 'active') {
    return tasks.filter((task) => !task.completed);
  }

  if (activeTab === 'completed') {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
};
