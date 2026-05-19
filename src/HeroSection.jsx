import React, { useEffect } from "react";
import "./HeroSection.css";

const HeroSection = () => {
  useEffect(() => {
    const gradientAnimation = () => {
      const gradient = document.querySelector(".gradient-bg");
      if (!gradient) return;

      let angle = 0;
      const colors = [
        "rgba(10, 10, 10, 1)",
        "rgba(18, 18, 18, 1)",
        "rgba(25, 25, 25, 1)",
        "rgba(10, 10, 10, 1)",
      ];

      const animate = () => {
        angle = (angle + 0.2) % 360;
        const gradientString = `linear-gradient(${angle}deg, ${colors.join(
          ", "
        )})`;
        gradient.style.background = gradientString;
        requestAnimationFrame(animate);
      };

      animate();
    };

    gradientAnimation();
  }, []);

  const scrollToServices = () => {
    const servicesSection = document.getElementById("services");
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero-section">
      <div className="gradient-bg"></div>

      {/* Glow Effects */}
      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>

      {/* Grid Overlay */}
      <div className="grid-overlay"></div>

      <div className="hero-content">
        <div className="text-container">
          <div className="badge">
            <span>Available for Freelance</span>
          </div>

          <div className="line-mask">
            <h1 className="hero-name">
              Mohammed <span>Ahad</span>
            </h1>
          </div>

          <div className="line-mask">
            <h2 className="hero-title">
              Web Developer & Interface Designer
            </h2>
          </div>

          <div className="line-mask">
            <p className="hero-description">
              Crafting pixel-perfect digital experiences with modern
              technologies, clean code, and elegant user interfaces that feel
              fast, smooth, and memorable.
            </p>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <h3>5+</h3>
              <p>Projects Completed</p>
            </div>

            <div className="stat">
              <h3>100%</h3>
              <p>Client Focused</p>
            </div>
          </div>

          <div className="cta-container">
            <button className="cta-button primary" onClick={scrollToServices}>
              <span>Get Started</span>

              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12H19M19 12L12 5M19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <a href="#work" className="cta-button secondary">
              <span>View Work</span>
            </a>
          </div>
        </div>

        {/* Right Side Card */}
        <div className="hero-card">
          <div className="card-top">
            <div className="dots">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <p>portfolio.js</p>
          </div>

          <div className="code-content">
            <span className="purple">const</span> developer = {"{"}
            <br />
            &nbsp;&nbsp;name: <span className="green">"Mohammed Ahad"</span>,
            <br />
            &nbsp;&nbsp;skills: [
            <span className="green">"React"</span>,{" "}
            <span className="green">"UI/UX"</span>,{" "}
            <span className="green">"Node.js"</span>],
            <br />
            &nbsp;&nbsp;passion:{" "}
            <span className="green">"Building modern experiences"</span>
            <br />
            {"}"}
          </div>
        </div>

        <div className="scroll-hint">
          <div className="scroll-line"></div>
          <span>Explore</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;