import React from "react";

const Technologies = () => {
  return (
    <>
      <style>{`
        .technologies-section {
          padding: 60px 20px;
          text-align: center;
        }
        .tech-title {
          font-size: 2.5rem;
          margin-bottom: 30px;
          color: #001f3f;
        }
        .tech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 25px;
          max-width: 1000px;
          margin: auto;
        }
        .tech-card {
          display: flex;
          flex-direction: column;
          justify-content: center;  /* Center vertically */
          align-items: center;      /* Center horizontally */
          padding: 20px;
          border-radius: 18px;
          backdrop-filter: blur(6px);
          border: 2px solid rgba(255, 255, 255, 0.4);
          background: rgba(255, 255, 255, 0.25);
          box-shadow: 0 0 20px rgba(160, 200, 255, 0.4);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          text-align: center;
        }
        .tech-card:hover {
          transform: translateY(-10px) scale(1.08);
          box-shadow: 0 0 30px rgba(120, 170, 255, 0.7);
        }
        .tech-card img {
          width: 60px;
          height: 60px;
          object-fit: contain;
          margin-bottom: 10px;
          animation: floatLogo 3s ease-in-out infinite;
          display: block; /* ensures image block-level for centering */
        }
        .tech-card p {
          font-size: 1rem;
          font-weight: 600;
          color: #333;
          margin: 0; /* remove extra margin */
        }
        @keyframes floatLogo {
          0% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0); }
        }
      `}</style>

      <section className="technologies-section">
        <h2 className="tech-title">OUR TECHNOLOGIES</h2>
        <div className="tech-grid">
          <div className="tech-card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />
            <p>React</p>
          </div>
          <div className="tech-card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" alt="Laravel" />
            <p>Laravel</p>
          </div>
          <div className="tech-card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React Native" />
            <p>React Native</p>
          </div>
          <div className="tech-card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" />
            <p>Node.js</p>
          </div>
          <div className="tech-card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" />
            <p>MongoDB</p>
          </div>
          <div className="tech-card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" />
            <p>MySQL</p>
          </div>
          <div className="tech-card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" alt="AWS" />
            <p>AWS</p>
          </div>
          <div className="tech-card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" alt="Azure" />
            <p>Azure</p>
          </div>
          <div className="tech-card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" alt="Google Cloud" />
            <p>Google Cloud</p>
          </div>
          <div className="tech-card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" />
            <p>JavaScript</p>
          </div>
          <div className="tech-card">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" />
            <p>TypeScript</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Technologies;
