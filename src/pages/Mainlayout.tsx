import React from 'react';
import Sidebar from '../Components/Sidebar'; // Adjust the path as necessary
import './App.css'; // Your main CSS file
import Dashboard from '../Components/Dashboard';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        {/* Your main content goes here */}
      </main>
    </div>
  );
}

export default App;