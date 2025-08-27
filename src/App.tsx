import React from 'react';
import logo from './logo.svg';
import './App.css';
import Sidebar from './Components/Sidebar'; // Import Sidebar

function App() {
  return (
    <div className="app-container"> {/* Changed from "App" to "app-container" */}
      <Sidebar /> {/* Add Sidebar component */}
      <div className="main-content"> {/* Wrap existing content in main-content */}
        <div className="App"> {/* Keep existing structure */}
          <header className="App-header">
            <img src={logo} className="App-logo" alt="logo" />
            <p>
              Edit <code>src/App.tsx</code> and save to reload.
            </p>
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
      </div>
    </div>
  );
}

export default App;
