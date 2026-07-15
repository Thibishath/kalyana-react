import React from 'react';

export default function Toast({ message }) {
  return (
    <div style={{
      position: 'fixed', bottom: '2rem', right: '2rem',
      background: 'var(--deep)', color: 'var(--gold-light)',
      padding: '1rem 1.5rem', borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--gold)', fontSize: '0.88rem',
      zIndex: 9999, maxWidth: '300px', boxShadow: 'var(--shadow)',
      animation: 'toastIn 0.35s ease',
    }}>
      <style>{`@keyframes toastIn { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }`}</style>
      {message}
    </div>
  );
}
