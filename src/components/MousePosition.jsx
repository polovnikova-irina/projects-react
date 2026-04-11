import { useState } from 'react';

function MousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  function handlePointerMove(e) {
    console.log(e);
    setPosition({ x: e.clientX, y: e.clientY });
  }

  return (
    <>
      <div
        style={{
          width: '100vw',
          height: '100vh',
        }}
        onPointerMove={handlePointerMove}
      >
        Координаты мыши: {position.x}, {position.y}
      </div>
    </>
  );
}

export default MousePosition;
