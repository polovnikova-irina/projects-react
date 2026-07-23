import { TASK_TABS } from './constants.js';

function TaskTabs({ activeTab, setActiveTab }) {
  return (
    <div className="tasks__tabs">
      {TASK_TABS.map((tab) => (
        <button
          key={tab.value}
          type="button"
          className={`tasks__tab ${activeTab === tab.value ? 'tasks__tab--active' : ''}`}
          onClick={() => setActiveTab(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default TaskTabs;
