import './settings.css';

export const Settings = ({ settings, onSetting }) => {
  return (
    <section className="settings">
      <h3 className="settings__title">Настройки</h3>

      <div className="settings__group">
        <p className="settings__group-title">Длительность (минуты)</p>

        <div className="settings__duration-grid">
          <label className="settings__field">
            <span className="settings__label">Фокус</span>
            <input
              className="settings__input"
              type="number"
              min="1"
              value={settings.focusDuration}
              onChange={(e) => onSetting('focusDuration', Number(e.target.value))}
            />
          </label>

          <label className="settings__field">
            <span className="settings__label">Перерыв</span>
            <input
              className="settings__input"
              type="number"
              min="1"
              value={settings.shortBreakDuration}
              onChange={(e) => onSetting('shortBreakDuration', Number(e.target.value))}
            />
          </label>

          <label className="settings__field">
            <span className="settings__label">Длинный</span>
            <input
              className="settings__input"
              type="number"
              min="1"
              value={settings.longBreakDuration}
              onChange={(e) => onSetting('longBreakDuration', Number(e.target.value))}
            />
          </label>
        </div>
      </div>

      <label className="settings__row">
        <span className="settings__row-label">Сессий до длинного перерыва</span>
        <input
          className="settings__small-input"
          type="number"
          min="0"
          value={settings.sessionsBeforeLongBreak}
          onChange={(e) => onSetting('sessionsBeforeLongBreak', Number(e.target.value))}
        />
      </label>

      <div className="settings__group settings__group--automation">
        <p className="settings__group-title">Автоматизация</p>

        <label className="settings__row">
          <span className="settings__row-label">Автостарт перерыва</span>
          <input
            className="settings__checkbox"
            type="checkbox"
            checked={settings.autoStartBreak}
            onChange={(e) => onSetting('autoStartBreak', e.target.checked)}
          />
        </label>

        <label className="settings__row">
          <span className="settings__row-label">Автостарт фокус-сессии</span>
          <input
            className="settings__checkbox"
            type="checkbox"
            checked={settings.autoStartFocus}
            onChange={(e) => onSetting('autoStartFocus', e.target.checked)}
          />
        </label>
      </div>
    </section>
  );
};

export default Settings;
