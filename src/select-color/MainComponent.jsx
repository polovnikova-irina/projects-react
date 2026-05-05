import ColorSelector from './ColorSelector.jsx';
import PreviewBox from './PreviewBox.jsx';
import { useState } from 'react';

function MainComponent() {
  const [color, setColor] = useState('');
  return (
    <>
      <ColorSelector color={color} setColor={setColor} />
      <PreviewBox color={color} />
    </>
  );
}

export default MainComponent;
