import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import './App.css';

const App: React.FC = () => (
  <>
    <header id="about">
      <a className="brand" href="#about">
        <img src={import.meta.env.BASE_URL + 'code.svg'} width="37" height="32" alt="" />
        David Crespo
      </a>
      <nav aria-label="Main">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a className="button" href="#contact">
          <FontAwesomeIcon icon={faEnvelope} /> Contact
        </a>
      </nav>
    </header>
    <MainContent />
    <Footer />
  </>
);

export default App;
