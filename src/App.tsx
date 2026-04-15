import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Capabilities from './components/Capabilities';
import Milestones from './components/Milestones';
import Experience from './components/Experience';
import TechStack from './components/TechStack';
import FeaturedProject from './components/FeaturedProject';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="pb-24 md:pb-0">
        <Hero />
        <Capabilities />
        <Milestones />
        <Experience />
        <TechStack />
        <FeaturedProject />
        <About />
        <Contact />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
