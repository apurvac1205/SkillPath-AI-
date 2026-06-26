import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import FeatureCard from "../components/FeatureCard";
import TestimonialSection from "../components/TestimonialSection";
import CTABanner from "../components/CTABanner";
import Footer from "../components/Footer";

function LandingPage() {
  return (
    <>
      <Navbar />

      <HeroSection />

      <section className="features">

        <h2>Our Features</h2>

        <div className="feature-container">

          <FeatureCard
            emoji="💻"
            title="Web Development"
            description="Learn HTML, CSS, JavaScript and React through practical projects."
          />

          <FeatureCard
            emoji="🤖"
            title="Artificial Intelligence"
            description="Understand AI concepts and build intelligent applications."
          />

          <FeatureCard
            emoji="🚀"
            title="Career Growth"
            description="Prepare for internships, placements and technical interviews."
          />

        </div>

      </section>

      <TestimonialSection />

      <CTABanner />

      <Footer />
    </>
  );
}

export default LandingPage;