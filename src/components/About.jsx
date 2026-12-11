import "./About.css";
function About() {
  return (
    <section id="about" className="content-section">
      <p className="section-label">01 / ABOUT</p>
      <h2>WHY I LIKE BUILDING THINGS</h2>
      <p className="about-text">
        I'm a developer who learns by building things, breaking them, and
        figuring out why they broke instead of just memorizing how they work.
        I work across web development, Android customization, desktop apps,
        and systems tinkering.
      </p>
      <p className="about-text">
        Most of my projects start as "I wonder how that works" — an LSPosed
        module, a local music server, a Linux system monitor in C. To be honest, I'm
        still learning a lot of this as I go, and I don't pretend otherwise.
        The projects below are exactly that: things I'm trying to make work,
        tested as I build them.
      </p>
      <div className="about-tags">
        <span>WEB DEVELOPMENT</span>
        <span>ANDROID CUSTOMIZATION</span>
        <span>DESKTOP &amp; SYSTEMS</span>
        <span>PYTHON &amp; SCRIPTING</span>
      </div>
      <dl className="about-facts">
        <div className="about-fact">
          <dt>FOCUS</dt>
          <dd>Web · Android customization · Desktop &amp; systems</dd>
        </div>
        <div className="about-fact">
          <dt>CURRENTLY LEARNING</dt>
          <dd>Java · C · C++</dd>
        </div>
        <div className="about-fact">
          <dt>GITHUB</dt>
          <dd>
            <a
              href="https://github.com/sabinaya-404"
              target="_blank"
              rel="noopener noreferrer"
            >
              @sabinaya-404 ↗
            </a>
          </dd>
        </div>
      </dl>
    </section>
  );
}
export default About;
