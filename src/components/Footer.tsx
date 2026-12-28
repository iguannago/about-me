import './Footer.css';

const Footer: React.FC = () => (
  <footer id="contact">
    <h2>Get in touch</h2>
    <div className="links">
      <a href="mailto:davidcrespoarroyo@gmail.com">davidcrespoarroyo@gmail.com</a>
      <a href="https://www.linkedin.com/in/davidcrespoarroyo/">LinkedIn</a>
      <a href="https://x.com/IguannaGo">X</a>
    </div>
    <small>© {new Date().getFullYear()} David Crespo</small>
    <a href="#about">Back to top ↑</a>
  </footer>
);

export default Footer;
