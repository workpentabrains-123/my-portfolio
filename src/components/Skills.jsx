import skillGroups from "../data/skills";

function Skills() {
  return (
    <section id="skills">
      <div className="sec-head reveal">
        <div className="sec-eyebrow">Tech Stack</div>
        <h2>Tools &amp; Technologies</h2>
        <p className="sec-desc">
          Core technologies I use to design, build, and ship full-stack
          applications.
        </p>
      </div>

      <div className="skills-grid reveal">
        {skillGroups.map((group) => (
          <div key={group.category} className="skill-group-card">
            <div className="skill-group-head">
              <h3>{group.category}</h3>
              <p>{group.subtitle}</p>
            </div>
            <div className="skill-pills">
              {group.items.map((item) => (
                <span key={item} className="skill-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
