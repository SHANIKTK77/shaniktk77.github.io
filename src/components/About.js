import "./About.css";

export default function About({ about }) {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__top">
          <h2 id="about-title">About me</h2>
          <p className="about__lede" data-reveal>
            {about.lede}
          </p>
        </div>
        <div className="about__areas">
          {about.areas.map((area) => (
            <div className="about__area" key={area.title} data-reveal>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
