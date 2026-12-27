import { section } from "../sections";
import SectionHead from "./SectionHead";
import ProjectCard from "./ProjectCard";
import TechList from "./TechList";
import "./Projects.css";

const { index, label } = section("projects");

export default function Projects({ apps }) {
  return (
    <section className="section section--alt" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead index={index} label={label} id="projects-title" title="Independent Development & Published Applications">
          <p>Independently developed and published mobile applications under SK_Tech.</p>
        </SectionHead>
        <div className="projects">
          {apps.map((app, i) => (
            <ProjectCard
              app={app}
              key={app.title}
              titleId={`project-${i}`}
              meta={app.category}
              links={[{ store: "Google Play", href: app.playStore }]}
            >
              <TechList items={app.tech} />
            </ProjectCard>
          ))}
        </div>
      </div>
    </section>
  );
}
