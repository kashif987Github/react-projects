import React from 'react';
import './App.css';
import Navbar from './components/navbar';
import About from './components/about';
import Discover from './components/discover';
import Features from './components/features';
import Award from './components/award';
import Gallery from './components/gallery';
import News from './components/news';
import Footer from './components/footer';
import HeroSection from './components/heroSection';

function App() {
  const heroImg = process.env.PUBLIC_URL + '/image/hero-section.png'

  return (
    <div className="App">
  <Navbar />
  <HeroSection/>
  <About />
  <Discover />
  <Features />
  <Award />
  <Gallery />
   <News />
   <Footer/>
    </div>
  );
}

export default App;
