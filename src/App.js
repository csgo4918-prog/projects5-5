
import React from 'react';
import './App.css';
import InputFocus from './components/InputFocus';
import FilteredList from './components/FilteredList';
import CounterApp from './components/CounterApp';

function App() {
  return (
    <div className="main-container">
      <h1 className="main-title">React Практика (Hooks)</h1>
      <InputFocus />
      <FilteredList />
      <CounterApp />
    </div>
  );
}

export default App;