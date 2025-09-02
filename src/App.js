import React from 'react';

import Navbar from './components/Navbar';
import Home from './components/Home';
import Intro from './components/Intro';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
      <div className="App">
        <Navbar />
        <main>
          <Home />
          <Intro />
          <About />
          <Projects />
          <Contact />
        </main>
      </div>
  );
}

export default App;
