import profilePic from "../assets/profile.jpg";

function About() {
  return (
    <section id="about">
      <div className="about-layout reveal">
        <div className="about-photo-wrap">
          <img src={profilePic} alt="Suseendhar T" className="about-photo" />
        </div>

        <div className="sec-head">
          <div className="sec-eyebrow">About</div>
          <h2>Full-stack, layer by layer</h2>
          <p className="sec-desc">
            I build end-to-end web applications with React on the frontend,
            Node.js and Express REST APIs on the backend, and MongoDB at the
            database layer — shipped and running in production on the SATS
            project.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
