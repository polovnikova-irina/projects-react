import React, { useRef } from 'react';

export function Task08_IgnoreRepeatedClick() {
  const clickedRef = useRef(false);

  const handleClick = () => {
    if (clickedRef.current) {
      return;
    }

    console.log('Клик обработан');
    clickedRef.current = true;
  };

  return <button onClick={handleClick}>Нажми меня</button>;
}
