import { useEffect, useState } from 'react';
import Tasks from './components/Tasks/Tasks.jsx';
import FocusSession from './components/FocusSession/FocusSession.jsx';
import StatisticsAndHistory from './components/StatisticsAndHistory/StatisticsAndHistory.jsx';
import Settings from './components/Settings/Settings.jsx';
import Menu from './components/Menu/Menu.tsx';
import './pomodoroTimer.css';
import { SECTIONS } from './constants/constants.js';
import {
  getSavedSessions,
  getSavedSettings,
  getSavedTasks,
  getSavedSelectedTaskId,
} from './utils/localStorage.js';

function PomodoroTimer() {
  const [tasks, setTasks] = useState(getSavedTasks);
  const [selectedTaskId, setSelectedTaskId] = useState(getSavedSelectedTaskId);
  const [sessions, setSessions] = useState(getSavedSessions);
  const [section, setSection] = useState(SECTIONS.tasks);
  const [settings, setSettings] = useState(getSavedSettings);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (selectedTaskId === null) {
      localStorage.removeItem('selectedTaskId');
      return;
    }

    localStorage.setItem('selectedTaskId', String(selectedTaskId));
  }, [selectedTaskId]);

  const selectedTask = tasks.find((task) => task.id === selectedTaskId);

  const handleSettingChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <>
      <h1 className="pomodoro__title">Фокус-сессии</h1>
      <Menu setSection={setSection} sections={SECTIONS} section={section} />

      {section === SECTIONS.tasks && (
        <Tasks
          tasks={tasks}
          setTasks={setTasks}
          selectedTaskId={selectedTaskId}
          setSelectedTaskId={setSelectedTaskId}
        />
      )}
      {section === SECTIONS.focusSessions && (
        <FocusSession
          selectedTask={selectedTask}
          setSessions={setSessions}
          sessions={sessions}
          settings={settings}
        />
      )}
      {section === SECTIONS.statistics && (
        <StatisticsAndHistory sessions={sessions} tasks={tasks} />
      )}
      {section === SECTIONS.settings && (
        <Settings onSetting={handleSettingChange} settings={settings} />
      )}
    </>
  );
}

export default PomodoroTimer;
