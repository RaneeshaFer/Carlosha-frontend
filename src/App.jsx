import React from 'react';

import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Work from './components/Work';
import About from './components/About';
import Technologies from './components/Technologies';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Highlights from "./components/Highlights";

function App() {
  return (
    <>
    <Header/>
      
      <Hero />
      <Services />
      <Work />
      <About />
      <Highlights />
      <Technologies />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
