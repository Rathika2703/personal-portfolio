import "./App.css";

function App() {
  return (
    <div>

      <nav className="navbar">
        <h2>My Portfolio</h2>

        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Skills</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </nav>

      <section className="home">
        <h1>Hello, I'm a Full Stack Developer 🚀</h1>
        <p>I build modern web applications.</p>
      </section>
      <section className="about">
  <h2>About Me</h2>

  <p>
    I am a passionate Full Stack Developer skilled in
    React.js, Node.js, MongoDB, HTML, CSS, and JavaScript.
  </p>
</section>
<section className="skills">
  <h2>My Skills</h2>

  <div className="skill-box">

    <div className="skill">HTML</div>
    <div className="skill">CSS</div>
    <div className="skill">JavaScript</div>
    <div className="skill">React.js</div>
    <div className="skill">Node.js</div>
    <div className="skill">MongoDB</div>

  </div>
</section>
<section className="projects">

  <h2>My Projects</h2>

  <div className="project-container">

    <div className="project-card">
      <h3>Portfolio Website</h3>
      <p>Built using React.js and CSS.</p>
    </div>

    <div className="project-card">
      <h3>Weather App</h3>
      <p>Weather application using API integration.</p>
    </div>

    <div className="project-card">
      <h3>Todo App</h3>
      <p>Task management application using JavaScript.</p>
    </div>

  </div>

</section>
<section className="contact">

  <h2>Contact Me</h2>

  <p>Email: yourname@gmail.com</p>

  <p>Phone: 9876543210</p>

</section>
    </div>
  );
}

export default App;