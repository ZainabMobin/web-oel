import React from 'react';

const imgMap = {
  mouse: '/images/mouse.jpeg',
  controller: '/images/controller.jpeg',
  keyboard: '/images/keyboard.jpeg',
  headset: '/images/headset.jpeg'
};

export default function ProductArt({ type, size = 'card' }) {
  const src = imgMap[type] || imgMap.mouse;
  const style =
    size === 'thumb'
      ? { width: '100%', height: '100%', objectFit: 'contain', borderRadius: 10 }
      : { width: '100%', height: '100%', objectFit: 'contain', borderRadius: 10 };

  return <img src={src} alt={type} style={style} />;
}