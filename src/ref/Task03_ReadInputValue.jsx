import React, { useRef, useState } from 'react';

export function Task03_ReadInputValue() {
  const inputRef = useRef(null);

  const handleClick = () => {
    console.log(inputRef.current.value);
  };

  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 400 }}>
      <input ref={inputRef} placeholder="Введи текст" />
      <button onClick={handleClick}>Считать значение</button>
    </div>
  );
}
