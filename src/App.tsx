import { Toaster } from 'react-hot-toast';
import Layout from '@/components/layout/Layout';
import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import About from '@/components/sections/About';
import Races from '@/components/sections/Races';
import Perks from '@/components/sections/Perks';
import Gallery from '@/components/sections/Gallery';
import Register from '@/components/sections/Register';
import Testimonials from '@/components/sections/Testimonials';
import FAQ from '@/components/sections/FAQ';
import Map from '@/components/sections/Map';
import Contact from '@/components/sections/Contact';

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            borderRadius: '10px',
            boxShadow: '0 8px 32px rgba(27,73,101,0.15)',
          },
        }}
      />
      <Layout>
        <Hero />
        <Stats />
        <About />
        <Races />
        <Perks />
        <Gallery />
        <Register />
        <Testimonials />
        <FAQ />
        <Map />
        <Contact />
      </Layout>
    </>
  );
}

export default App;
