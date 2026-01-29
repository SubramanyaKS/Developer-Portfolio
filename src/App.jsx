import './App.css';
import About from './features/About/About';
import Education from './features/Education/Education';
import Footer from './components/Footer/Footer';
import Header from './features/Header/Header';
import NavigationBar from './components/Navigation/NavigationBar'
import 'bootstrap/dist/css/bootstrap.css';
import ProjectUI from './features/Projects/ProjectUI';
import Experience from './features/Experience/Experience';
import Contact from './features/Contact/Contact';
import Skills from './features/Skills/Skills';

function App() {
  return ( 
  <>
  <NavigationBar/>
  <Header/>
  <About/>
  <Experience/>
  <Education/>
  <Skills/>
  <ProjectUI/>
  <Contact/>
  <Footer/>
  </>
  )
}

export default App
