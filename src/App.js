// src/App.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import UserList from './UserList';

function App() {
  return (
    <div className="App bg-light min-vh-100 py-4">
      <UserList />
    </div>
  );
}

export default App;
