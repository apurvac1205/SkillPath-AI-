import "../styles/testimonial.css";

function TestimonialSection() {
  return (
    <section className="testimonial">

      <h2>What Our Students Say</h2>

      <div className="testimonial-box">

        <p>
          "SkillPath AI helped me improve my React skills
          and prepare for internships."
        </p>

        <h4>- Apurva</h4>

      </div>

      <div className="testimonial-box">

        <p>
          "The learning path is simple and project-based.
          Highly recommended!"
        </p>

        <h4>- Student</h4>

      </div>

    </section>
  );
}

export default TestimonialSection;