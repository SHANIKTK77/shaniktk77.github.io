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
import Scene from "./components/Scene";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Work from "./components/Work";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import MoreApps from "./components/MoreApps";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const RESUME_NAME = "Shadman-Khan-Khattak-Resume.pdf";

function App() {
  useReveal();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Scene />
      <Header name={profile.name} />
      <main id="main" tabIndex="-1">
        <Hero profile={profile} stats={stats} games={games} resume={resume} resumeName={RESUME_NAME} />
        <About about={about} />
        <Experience experience={experience} education={education} intro={experienceIntro} />
        <Work games={games} iosConversion={iosConversion} />
        <Skills skills={skills} />
        <Projects apps={featuredApps} />
        <MoreApps apps={moreApps} developerPage={developerPage} solo={soloProject} />
        <Achievements stats={stats} games={games} />
        <Contact profile={profile} resume={resume} resumeName={RESUME_NAME} />
      </main>
      <Footer name={profile.name} />
    </>
  );
}

export default App;
