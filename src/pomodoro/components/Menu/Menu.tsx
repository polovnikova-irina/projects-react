import TaskImage from '../images/tasks.png';
import FocusSessionsImage from '../images/focusSessions.png';
import StatisticsImage from '../images/statistics.png';
import SettingsImage from '../images/settings.png';
import './menu.css';

export const Menu = ({ section, setSection, sections }) => {
  return (
    <nav className="menu">
      <button
        className={`menu__button ${section === sections.tasks ? 'menu__button--active' : ''}`}
        onClick={() => setSection(sections.tasks)}
      >
        <img className="menu__icon" src={TaskImage} alt="Задачи" />
      </button>

      <button
        className={`menu__button ${
          section === sections.focusSessions ? 'menu__button--active' : ''
        }`}
        onClick={() => setSection(sections.focusSessions)}
      >
        <img className="menu__icon" src={FocusSessionsImage} alt="Фокус-сессии" />
      </button>

      <button
        className={`menu__button ${section === sections.statistics ? 'menu__button--active' : ''}`}
        onClick={() => setSection(sections.statistics)}
      >
        <img className="menu__icon" src={StatisticsImage} alt="Статистика" />
      </button>

      <button
        className={`menu__button ${section === sections.settings ? 'menu__button--active' : ''}`}
        onClick={() => setSection(sections.settings)}
      >
        <img className="menu__icon" src={SettingsImage} alt="Настройки" />
      </button>
    </nav>
  );
};

export default Menu;
