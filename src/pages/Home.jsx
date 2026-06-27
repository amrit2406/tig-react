import React from 'react';
import Hero from '../components/home/Hero';
import Services from '../components/home/ServiceS';
import Stats from '../components/home/Stats';
import ScrollRevealPortfolio from '../components/home/ScrollRevealPortfolio';
import About from '../components/home/AboutS';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <Hero />
      {/* <About /> */}
      <Services />
      <Stats />
      <ScrollRevealPortfolio />
    </div>
  );
}