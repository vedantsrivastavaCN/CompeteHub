import React from 'react'
import './App.css'
import { useEffect } from 'react';
import Routes from './components/routing/Routes'

function App() {
  useEffect(() => {
    // Set dark mode by default
    document.documentElement.classList.add("dark");

    // Optional: Save theme in localStorage
    if (!localStorage.getItem("theme")) {
      localStorage.setItem("theme", "dark");
    }
  }, []);


  return (
    <div>
      <Routes/>
    </div>
  )
}

export default App
