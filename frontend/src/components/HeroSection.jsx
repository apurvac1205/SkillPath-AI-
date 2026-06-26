import "../styles/hero.css";

function HeroSection() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>
          Learn AI and Web Development the Smart Way
        </h1>

        <p>
          SkillPath AI helps students build practical skills,
          create projects, and prepare for internships and jobs.
        </p>

        <div className="hero-buttons">

          <button>
            Get Started
          </button>

          <button className="secondary-btn">
            Learn More
          </button>

        </div>

      </div>

    </section>
  );
}

export default HeroSection;