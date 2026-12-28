import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowDown, faArrowUpRightFromSquare, faCode, faLayerGroup,
  faCloud, faArrowsSpin,
} from '@fortawesome/free-solid-svg-icons';
import './MainContent.css';

const skills = [
  {
    title: 'Backend engineering',
    icon: faLayerGroup,
    items: [
      'Java 8 / 11 / 21 / 25', 'Spring Boot', 'Python', 'OAuth 2.0',
      'Kafka', 'PostgreSQL', 'MySQL', 'MongoDB', 'Neo4j', 'Redis',
      'JUnit 5', 'Performance testing',
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: faCloud,
    items: [
      'AWS', 'Microsoft Azure', 'Google Cloud', 'Docker', 'Kubernetes',
      'Terraform', 'Ansible', 'CI/CD', 'Maven', 'Gradle',
    ],
  },
  { title: 'Web development', icon: faCode, items: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'HTML', 'CSS'] },
  { title: 'Agile practices', icon: faArrowsSpin, items: ['Scrum', 'Kanban', 'Extreme Programming'] },
];

const github = 'https://github.com/iguannago';
const projects = [
  { name: 'Shopping cart', repo: 'shopping-cart-nestjs' },
  { name: 'Coding katas', repo: 'Katas' },
];

const MainContent: React.FC = () => (
  <main>
    <section className="intro" aria-labelledby="name">
      <div>
        <h1 id="name">Hi, I’m <em>David.</em></h1>
        <p className="role">Senior Software Engineer</p>
        <p className="bio">
          I build backend services with Java and Spring Boot, automate cloud
          deployments with Terraform and Ansible, and create web apps with React.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">
            View projects <FontAwesomeIcon icon={faArrowDown} />
          </a>
          <a className="button" href={github}>
            GitHub <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
          </a>
        </div>
      </div>
      <img src={import.meta.env.BASE_URL + 'workspace.webp'} alt="" width="1200" height="800" />
    </section>

    <section id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills</h2>
      <div className="skills-grid">
        {skills.map(({ title, icon, items }) => (
          <div className="skill" key={title}>
            <FontAwesomeIcon icon={icon} />
            <h3>{title}</h3>
            <ul>
              {items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <ul className="projects">
        {projects.map(({ name, repo }) => (
          <li key={repo}>
            <a href={github + '/' + repo}>
              {name}
              <span>GitHub <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  </main>
);

export default MainContent;
