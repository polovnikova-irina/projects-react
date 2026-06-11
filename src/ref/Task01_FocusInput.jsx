import React, { useRef } from 'react';

export function Task01_FocusInput() {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.focus();
  };

  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 400 }}>
      <input ref={inputRef} placeholder="Поле ввода" />
      <button onClick={handleClick}>Сфокусироваться на поле</button>
    </div>
  );
}
