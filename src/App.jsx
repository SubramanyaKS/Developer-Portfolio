import { useEffect } from 'react';
import './App.css';
import About from './features/About/About';
import Education from './features/Education/Education';
import Footer from './components/Footer/Footer';
import Header from './features/Header/Header';
import NavigationBar from './components/Navigation/NavigationBar';
import BackToTop from './components/BackToTop/BackToTop';
import 'bootstrap/dist/css/bootstrap.css';
import ProjectUI from './features/Projects/ProjectUI';
import Experience from './features/Experience/Experience';
import Contact from './features/Contact/Contact';
import Skills from './features/Skills/Skills';
import { siteConfig } from './data/data';

function App() {
  useEffect(() => {
    if (siteConfig.pageTitle) {
      document.title = siteConfig.pageTitle;
    }
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <NavigationBar />
      <main id="main-content">
        <Header />
        <About />
        <Experience />
        <Education />
        <Skills />
        <ProjectUI />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
