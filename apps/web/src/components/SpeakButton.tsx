'use client';

import { useState } from 'react';

interface SpeakButtonProps {
  text: string;
  size?: 'sm' | 'md';
}

export function SpeakButton({ text, size = 'md' }: SpeakButtonProps) {
  const [speaking, setSpeaking] = useState(false);

  const speak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert('Trình duyệt không hỗ trợ phát âm. Vui lòng dùng Chrome hoặc Edge!');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.82;
    utterance.pitch = 1;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const btnSize = size === 'sm' ? '1.5rem' : '1.85rem';
  const fontSize = size === 'sm' ? '0.7rem' : '0.8rem';

  return (
    <button
      onClick={speak}
      title={`Nghe phát âm: "${text}"`}
      style={{
        width: btnSize,
        height: btnSize,
        borderRadius: '50%',
        border: 'none',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize,
        background: speaking
          ? 'hsl(var(--primary))'
          : 'hsl(var(--primary) / 0.15)',
        color: speaking ? 'white' : 'hsl(var(--primary))',
        flexShrink: 0,
        transition: 'all 0.18s',
        animation: speaking ? 'pulse 0.6s infinite' : 'none',
      }}
    >
      {speaking ? '🔊' : '🔈'}
    </button>
  );
}
