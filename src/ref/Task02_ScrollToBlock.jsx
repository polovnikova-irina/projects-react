import React, { useRef } from 'react';

export function Task02_ScrollToBlock() {
  const ref = useRef(null);

  const handleClick = () => {
    ref.current.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <button onClick={handleClick}>Прокрутить к цели</button>

      <div style={{ height: 400, border: '1px dashed #ccc' }}>Контент</div>

      <div style={{ height: 400, border: '1px dashed #ccc' }}>Контент</div>

      <div ref={ref} style={{ padding: 24, border: '2px solid black' }}>
        Цель
      </div>
    </div>
  );
}
