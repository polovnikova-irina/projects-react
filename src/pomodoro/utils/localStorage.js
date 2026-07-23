import { DEFAULT_SETTINGS } from '../constants/constants.js';

export const getSavedTasks = () => {
  const savedTasks = localStorage.getItem('tasks');

  return savedTasks ? JSON.parse(savedTasks) : [];
};

export const getSavedSessions = () => {
  const savedSessions = localStorage.getItem('sessions');

  return savedSessions ? JSON.parse(savedSessions) : [];
};

export const getSavedSettings = () => {
  const savedSettings = localStorage.getItem('settings');

  return savedSettings ? JSON.parse(savedSettings) : DEFAULT_SETTINGS;
};

export const getSavedSelectedTaskId = () => {
  const savedId = localStorage.getItem('selectedTaskId');

  return savedId ? Number(savedId) : null;
};
