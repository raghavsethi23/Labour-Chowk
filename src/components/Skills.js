const skills = [
  "Mason",
  "Plumber",
  "Painter",
  "Electrician",
  "Carpenter",
  "Driver"
];

function Skills() {

  return (
    <section className="skills">

      <h2>Skill Categories We Support</h2>

      <div className="skillGrid">

        {skills.map((skill) => (

          <div className="skillCard">
            <h3>{skill}</h3>
            <p>Join now</p>
          </div>

        ))}

      </div>

    </section>
  );
}

export default Skills;