import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/pages.css";

function AboutPage() {
  return (
    <>
      <Navbar />

      <section className="page">

        <h1>About SkillPath AI</h1>

        <p>
          SkillPath AI is an interactive learning platform
          designed to help students master Web Development
          and Artificial Intelligence through hands-on
          projects.
        </p>

        <h2>Our Mission</h2>

        <p>
          Our goal is to make technical learning simple,
          practical and career-oriented.
        </p>

        <h2>Key Features</h2>

        <ul>
          <li>Project Based Learning</li>
          <li>AI & Web Development</li>
          <li>Career Guidance</li>
          <li>Modern Technologies</li>
        </ul>

      </section>

      <Footer />
    </>
  );
}

export default AboutPage;