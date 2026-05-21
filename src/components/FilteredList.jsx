import React, { useState, useMemo } from 'react';

function FilteredList() {
  const [dummyState, setDummyState] = useState(0);
  const numbers = [10, 15, 20, 25, 30, 35, 40];

  const filteredNumbers = useMemo(() => {
    return numbers.filter(num => num > 20);
  }, []);

  return (
    <div className="section-box">
      <h2>Числа больше 20 (useMemo)</h2>
      <ul className="number-list">
        {filteredNumbers.map((num, index) => (
          <li key={index}>{num}</li>
        ))}
      </ul>
      <button onClick={() => setDummyState(prev => prev + 1)} className="btn green-btn">
        Обновить ({dummyState})
      </button>
    </div>
  );
}

export default FilteredList;