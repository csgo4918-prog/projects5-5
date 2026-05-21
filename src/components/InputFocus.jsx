import React, { useRef } from 'react';

function InputFocus() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div className="section-box">
      <h2>1. Фокус на Input (useRef)</h2>
      <input ref={inputRef} type="text" placeholder="Введите текст..." className="custom-input" />
      <button onClick={handleFocus} className="btn blue-btn">Фокус</button>
    </div>
  );
}

export default InputFocus;