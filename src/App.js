// Global styles first so component styles can build on them
import "./styles/tokens.css";
import "./styles/base.css";
import resume from "./Assets/Resume.pdf";
import {
  profile,
  about,
  stats,
  games,
  soloProject,
  featuredApps,
  moreApps,
  developerPage,
  experience,
  experienceIntro,
  iosConversion,
  education,
  skills,
} from "./data";
import useReveal from "./hooks/useReveal";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Work from "./components/Work";
import IosConversion from "./components/IosConversion";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import MoreApps from "./components/MoreApps";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const RESUME_NAME = "Shadman-Khan-Khattak-Resume.pdf";

// The games the hero's console can show: the ones that read best on a small screen
const HERO_GAMES = ["Prado Car Parking", "Kung Fu Karate", "Crazy Car Racing", "Rider 3D"];
const heroGames = games.filter((g) => HERO_GAMES.includes(g.title));

function App() {
  useReveal();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="backdrop" aria-hidden="true">
        <div className="container backdrop__lines">
          <div />
        </div>
      </div>
      <Header name={profile.name} />
      <main id="main" tabIndex="-1">
        <Hero profile={profile} stats={stats} games={heroGames} resume={resume} resumeName={RESUME_NAME} />
        <Achievements stats={stats} games={games} />
        <Work games={games} />
        <IosConversion {...iosConversion} />
        <Projects apps={featuredApps} />
        <MoreApps apps={moreApps} developerPage={developerPage} solo={soloProject} />
        <Skills skills={skills} />
        <Experience experience={experience} education={education} intro={experienceIntro} />
        <About about={about} />
        <Contact profile={profile} resume={resume} resumeName={RESUME_NAME} />
      </main>
      <Footer name={profile.name} />
    </>
  );
}

export default App;
