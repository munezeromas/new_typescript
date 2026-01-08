import React from 'react';
import Header from './components/Header';
import Hello from './components/Hello';
import Features from './components/Features';
import './styles/App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hello />
        <Features />
      </main>
    </div>
  );
}

export default App;