import React from "react";

const About = () => {
  return (
    <>
      {/* ABOUT SECTION */}
      <section id="about" className="about">
        <h2>OUR STORY</h2>

        <p>
          At <strong>CARLOSHA</strong>, we began with one goal: to make technology
          simple, meaningful, and beautifully designed. What started as a small
          creative team has grown into a studio that builds smart, user-focused
          digital solutions.
        </p>

        <p>
          We combine thoughtful design with modern technology to create websites
          and platforms that are intuitive, scalable, and aligned with your
          brand’s goals. Every project starts with understanding your vision and
          ends with delivering results that elevate your digital presence.
        </p>

        <p>
          Today, CARLOSHA continues to innovate, crafting digital experiences that
          help businesses stand out, connect, and grow.
        </p>

        <div className="about-highlights">
          <div className="highlight-item">
            <i className="fas fa-bullseye"></i>
            <h3>Our Mission</h3>
            <p>
              To empower businesses with innovative digital solutions and
              creative technology strategies that drive growth, engagement, and
              long-term success.
            </p>
          </div>

          <div className="highlight-item">
            <i className="fas fa-lightbulb"></i>
            <h3>Our Vision</h3>
            <p>
              To become a globally trusted digital transformation partner,
              recognized for innovation, quality, and exceptional service across
              industries.
            </p>
          </div>

          <div className="highlight-item">
            <i className="fas fa-users"></i>
            <h3>Our Team</h3>
            <p>
              A passionate group of designers, developers, and digital
              strategists working together to turn ideas into impactful digital
              experiences. Our team combines creativity, technical expertise,
              and strategic thinking to deliver results that matter.
            </p>
          </div>
        </div>
      </section>

      {/* CSS */}
      <style>{`
        .about {
          text-align: center;
          padding: 100px 50px;
        }

        .about h2 {
          font-size: 2.5rem;
          margin-bottom: 20px;
          font-weight: 700;
          color: #001f3f;
        }

        .about > p {
          max-width: 900px;
          font-size: 1.1rem;
          font-weight: 500;
          margin: 40px auto;
          line-height: 1.9;
          color: #001f3f;
          background: rgba(255, 255, 255, 0.97);
          padding: 35px 40px;
          border-radius: 16px;
          box-shadow: 0 6px 25px rgba(0, 0, 0, 0.12);
          text-align: justify;
          position: relative;
          overflow: hidden;
          opacity: 0;
          transform: translateY(30px);
          animation: fadeUpCard 1s ease forwards;
        }

        .about > p::before {
          content: "";
          position: absolute;
          inset: -2px;
          border-radius: 16px;
          background: linear-gradient(135deg, #6a11cb, #2575fc, #00C9FF);
          z-index: -1;
          opacity: 0.2;
          transition: 0.4s ease;
        }

        .about > p:hover {
          transform: translateY(-4px) scale(1.01);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.10);
        }

        .about > p:hover::before {
          opacity: 0.45;
          filter: blur(3px);
        }

        @keyframes fadeUpCard {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .about-highlights {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          margin-top: 40px;
          gap: 30px;
        }

        .highlight-item {
          background: linear-gradient(135deg, #d9f0ff, #b3cfff, #e0ccff);
          padding: 30px;
          border-radius: 15px;
          width: 280px;
          box-shadow: 0 6px 25px rgba(0, 0, 0, 0.12);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          color: #001f3f;
        }

        .highlight-item:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 35px rgba(0, 0, 0, 0.15);
        }

        .highlight-item i {
          font-size: 2rem;
          color: #9508a2;
          margin-bottom: 15px;
        }

        .highlight-item h3 {
          font-size: 1.2rem;
          margin-bottom: 10px;
          color: #001f3f;
        }

        @media (max-width: 768px) {
          .about-highlights {
            flex-direction: column;
            align-items: center;
          }

          .highlight-item {
            width: 90%;
          }

          .about {
            padding: 80px 20px;
          }
        }

        .services, .work, .about, .contact {
          padding: 80px 20px;
          text-align: center;
        }
      `}</style>
    </>
  );
};

export default About;
