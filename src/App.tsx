// Imports the page styling.
import './App.css';

// Imports the reusable components from my UI Garden component library.
import { Card } from './Components/Card/Index';
import { HeroImage } from './Components/HeroImage/Index';
import { Img } from './Components/Img/Index';
import { Label } from './Components/Label/Index';
import { Table } from './Components/Table/Index';
import { Text } from './Components/Text/Index';

// Imports all of my portfolio content from portfolioData.ts.
import {
  basicInfo,
  developerSetup,
  projects,
  resources,
  skills,
} from './portfolioData';

// App is the main page of my portfolio website.
function App() {
  return (
    // <main> contains the primary content of the page.
    <main className="app">
      {/* BASIC INFORMATION */}
      {/* Displays my name and program in the large banner. */}
      <HeroImage
        title={basicInfo.name}
        subtitle={basicInfo.program}
        imageUrl="/ui-garden.svg"
      />

      <section className="gallery-section" id="about">
        <h2>About Me</h2>
        <Text content={basicInfo.about} />

        {/* My contact links open in a new tab.
            rel="noreferrer" is a safety setting for links that open new tabs. */}
        <div className="link-row">
          <a href={basicInfo.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={basicInfo.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </section>

      {/* WORK */}
      <section className="gallery-section" id="work">
        <h2>Work</h2>

        {/* Builds one box for each project in my projects list. */}
        <div className="component-grid">
          {projects.map((project) => (
            // key helps React keep track of each box in the list.
            <article className="component-example" key={project.title}>
              {/* My Card shows the image, title, and description. */}
              <Card
                title={project.title}
                description={project.description}
                imageUrl={project.imageUrl}
              />

              {/* Shows each technology as a small Label tag. */}
              <div className="tag-list">
                {project.techList.map((tech) => (
                  <Label key={tech} text={tech} />
                ))}
              </div>

              <a href={project.link} target="_blank" rel="noreferrer">
                View on GitHub
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="gallery-section" id="skills">
        <h2>Skills</h2>
        <Text content={skills.description} />

        <h3>Languages and Frameworks</h3>
        <div className="tag-list">
          {skills.languages.map((language) => (
            <Label key={language} text={language} />
          ))}
        </div>

        <h3>Tools</h3>
        <div className="tag-list">
          {skills.tools.map((tool) => (
            <Label key={tool} text={tool} />
          ))}
        </div>
      </section>

      {/* RESOURCES */}
      <section className="gallery-section" id="resources">
        <h2>Resources</h2>

        {/* Builds one box for each resource in my resources list. */}
        <div className="component-grid">
          {resources.map((resource) => (
            <article className="component-example" key={resource.title}>
              {/* Keeps the icon small instead of stretching it. */}
              <div className="resource-icon">
                <Img src={resource.iconUrl} alt={`${resource.title} icon`} />
              </div>

              <h3>{resource.title}</h3>
              <Text content={resource.summary} />

              <a href={resource.link} target="_blank" rel="noreferrer">
                Visit website
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* DEVELOPER SETUP */}
      <section className="gallery-section" id="developer-setup">
        <h2>Developer Setup</h2>
        <Text content={developerSetup.description} />

        {/* My Table component builds the whole table from the headers and rows.
            The table-container lets it scroll sideways on small screens. */}
        <div className="table-container">
          <Table
            headers={developerSetup.headers}
            rows={developerSetup.rows}
            footerText="My everyday developer setup"
          />
        </div>
      </section>
    </main>
  );
}

// Makes App available to index.tsx, which displays it in the browser.
export default App;
