import React from "react";

const Highlights = () => {
  return (
    <>
      <style>{`
        .services-highlight { padding: 80px 5%; text-align:center; }
        .services-highlight h2 { font-size:2.5rem; margin-bottom:30px; color:#001f3f; }
        .highlight-cards { display:grid; grid-template-columns:repeat(3,1fr); gap:25px; }
       .flip-card { perspective:1200px; aspect-ratio: 4 / 3.8; width:100%; }

        .flip-card-inner { width:100%; height:100%; position:relative; transform-style:preserve-3d; transition: transform 0.8s ease; }
        .flip-card:hover .flip-card-inner { transform: rotateY(180deg); }
        .flip-card-front, .flip-card-back { position:absolute; inset:0; border-radius:14px; backface-visibility:hidden; display:flex; justify-content:center; align-items:center; padding:28px; text-align:center; overflow:hidden; }
        .flip-card-front { display:flex; flex-direction:column; justify-content:flex-start; align-items:center; background-color:#001f3f; border:2px solid #001f3f; color:#fff; height:100%; padding:0; }
        .card-img { width:100%; height:80%; object-fit:cover; }
        .flip-card-front h3 { font-size:1.3rem; margin-top:auto; margin-bottom:25px; padding:0 10px; color:#fff; text-align:center; line-height:1.3; word-wrap:break-word; }
        .flip-card-back { background:#fff; color:#001f3f; border:2px solid #001f3f; transform:rotateY(180deg); font-size:1.15rem; line-height:1.6; font-weight:600; display:flex; justify-content:center; align-items:center; padding:28px; backface-visibility:hidden; }
        @media(max-width:900px) { .highlight-cards { grid-template-columns:1fr; } .flip-card { min-height:260px; ; height:auto; } }
      `}</style>

      <section className="services-highlight">
        <h2>WHY CHOOSE US?</h2>

        <div className="highlight-cards">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <img src="/assets/creative.png" alt="Creative Design" className="card-img" />
                <h3>Creative & User-Focused Design</h3>
              </div>
              <div className="flip-card-back">
                <p>
                  We design visually striking, user-friendly interfaces that enhance engagement and strengthen your brand’s online presence.
                </p>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <img src="/assets/modern.png" alt="Modern Technology" className="card-img" />
                <h3>Modern & High-Performance Technology</h3>
              </div>
              <div className="flip-card-back">
                <p>
                  From frontend to backend, we build with the latest, most reliable technologies to ensure speed, security, and scalability.
                </p>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <img src="/assets/time.png" alt="On Time Delivery" className="card-img" />
                <h3>Reliable On-Time Delivery</h3>
              </div>
              <div className="flip-card-back">
                <p>
                  We respect your time and guarantee timely project delivery without compromising quality or performance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Highlights;
