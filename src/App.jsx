import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Menu from './components/Menu';
import SpecialOffers from './components/SpecialOffers';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <Menu />
        <SpecialOffers />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
