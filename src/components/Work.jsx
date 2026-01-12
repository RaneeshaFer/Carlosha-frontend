import React from "react";

const workData = [
  {
    title: "ST.JOSEPH'S COLLEGE PROJECT",
    img: "/assets/st.joseph.jpg",
  },
  {
    title: "UNIZONE CLASS PROJECT",
    img: "/assets/uni.jpg",
  },
];

const Work = () => {
  return (
    <>
      {/* WORK SECTION */}
      <section id="work" className="work">
        <h2>OUR PROJECTS</h2>

        <div className="work-gallery">
          {workData.map((item, index) => (
            <div className="work-item" key={index}>
              <h3>{item.title}</h3>

              <div className="work-card">
                <img
                  src={item.img}
                  alt={item.title}
                  className="work-img"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CSS */}
      <style>{`
        .services, .work, .about, .contact {
          padding: 80px 20px;
          text-align: center;
        }

        .work h2 {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 40px;
          color: #001f3f;
        }

        .work-gallery {
          display: flex;
          flex-wrap: wrap;
          gap: 120px;
          justify-content: center;
        }

        .work-item {
          width: 470px;
          text-align: center;
        }

        .work-item h3 {
          font-size: 1.5rem;
          font-weight: 600; /* slightly bold, same font */
          margin-bottom: 15px;
          color: #001f3f;
        }

        .work-card {
          width: 470px;
          height: 320px;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 4px 18px rgba(0,0,0,0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .work-card:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
        }

        .work-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          border-radius: inherit;
        }

        /* RESPONSIVE */
        @media (max-width: 600px) {
          .work-item,
          .work-card {
            width: 100%;
            height: auto;
          }

          .work-card {
            aspect-ratio: 16 / 9;
          }

          .work-gallery {
            gap: 60px;
          }
        }
      `}</style>
    </>
  );
};

export default Work;
