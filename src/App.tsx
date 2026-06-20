import React from 'react';
import Salutation from './components/Salutation';
import Compteur from './components/Compteur';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="app-container">
      <h1>Application React TypeScript</h1>

      <div className="section">
        <h2>Composant Salutation</h2>
        <Salutation nom="Issa" />
        <Salutation nom="Ange" />
        <Salutation nom="Ismael" />
      </div>

      <div className="section">
        <h2>Composant Compteur</h2>
        <Compteur />
      </div>
    </div>
  );
};

export default App;
