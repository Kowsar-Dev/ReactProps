import { useState } from 'react'

import './App.css'

import CardList from "./components/CardList";
import "./index.css";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center py-6">User Profiles</h1>
      <CardList />
    </div>
  );
}

export default App;
