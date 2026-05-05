import { useState } from 'react';

export default function TabView() {
  const [isActiveTab, setIsActiveTab] = useState('Profile');

  return (
    <div>
      <div>
        <button onClick={() => setIsActiveTab('profile')}>Профиль</button>
        <button onClick={() => setIsActiveTab('messages')}>Сообщения</button>
        <button onClick={() => setIsActiveTab('settings')}>Настройки</button>
      </div>

      <div style={{ marginTop: '20px' }}>
        {isActiveTab === 'profile' && <p>Это ваш профиль</p>}
        {isActiveTab === 'messages' && <p>У вас 5 новых сообщений</p>}
        {isActiveTab === 'settings' && <p>Настройки аккаунта</p>}
      </div>
    </div>
  );
}
