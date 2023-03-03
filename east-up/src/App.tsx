import React from 'react';
import logo from './logo.svg';
import './App.css';
import 'storybook/dist/css/head.css';
import { Button } from 'storybook';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        Banana
        <Button text="banana" variant="primary" onClick={() => {console.log('your getting a banana')}} />
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
