import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Sticky Glass Navbar */}
      <Navbar />

      <main className="flex-grow">
        {/* Hero with live metrics and showreel */}
        <Hero />

        {/* 360 Services */}
        <Services />

        {/* Filterable Portfolio */}
        <Portfolio />

        {/* About, Team, Brand Partners & Testimonials */}
        <About />

        {/* Media Blog & Insights */}
        <Blog />

        {/* Netlify Form & Contact + FAQ */}
        <Contact />
      </main>

      {/* Footer & Newsletter */}
      <Footer />
    </div>
  );
}
