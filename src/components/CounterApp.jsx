import React, { useState, useCallback } from 'react';

const ChildButton = React.memo(({ onClick, children, className }) => {
  return (
    <button onClick={onClick} className={`btn ${className}`}>
      {children}
    </button>
  );
});

function CounterApp() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  const reset = useCallback(() => {
    setCount(0);
  }, []);

  return (
    <div className="section-box">
      <h2>3. Счётчик (useCallback)</h2>
      <p className="counter-value">Значение: {count}</p>
      <div className="btn-group">
        <ChildButton onClick={increment} className="purple-btn">Увеличить</ChildButton>
        <ChildButton onClick={reset} className="red-btn">Сбросить</ChildButton>
      </div>
    </div>
  );
}

export default CounterApp;