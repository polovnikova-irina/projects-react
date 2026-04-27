import ToDoList from './components/ToDoList.jsx';
import Modal from './components/Modal.jsx';
import { useState } from 'react';
import UserList from './components/UserList.jsx';
import MemoryGame from './components/memoryGame/MemoryGame.jsx';
import Game from './components/game/Game.jsx';

function App() {
  // const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      {/*<ToDoList />;*/}
      {/*<Modal title={'Заголовок'} isOpen={isOpen} onClose={() => setIsOpen(false)}>*/}
      {/*  <p>Текст модального окна</p>*/}
      {/*</Modal>*/}
      {/*<UserList />*/}
      {/*<MemoryGame />*/}
      <Game />
    </>
  );
}

export default App;
