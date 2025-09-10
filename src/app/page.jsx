'use client';

import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Gallery } from './components/sections/Gallery';
import { WhyUs } from './components/sections/WhyUs';
import { Catalogue } from './components/sections/Catalogue';
import { Map } from './components/sections/Map';
import { Footer } from './components/sections/Footer';

const Home = () => {
  return (
    <main id='main'>
      <Hero />
      <About />
      <Gallery />
      <WhyUs />
      <Catalogue />
      <Map />
      <Footer />
    </main>
  );
};

export default Home;
