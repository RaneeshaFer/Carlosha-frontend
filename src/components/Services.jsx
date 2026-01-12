import React, { useState } from "react";

const servicesData = [
  {
    title: "WEB DESIGN AND DEVELOPMENT",
    desc: "Creating modern, responsive websites that reflect your brand identity and provide seamless user experiences across all devices.",
    img: "/assets/web design and dev.jpg",
  },
  {
    title: "MOBILE APP DEVELOPMENT",
    desc: "Building intuitive and high-performance mobile applications for iOS and Android that engage users and drive business growth.",
    img: "/assets/mobile app dev.jpg",
  },
  {
    title: "ERP SOLUTIONS",
    desc: "Delivering tailored ERP solutions to streamline your business operations, improve efficiency, and provide actionable insights.",
    img: "/assets/ERP.jpg",
  },
];

const Services = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeService, setActiveService] = useState(null);

  const openModal = (service) => {
    setActiveService(service);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setActiveService(null);
  };

  return (
    <>
      {/* SERVICES SECTION */}
      <section id="services" className="services">
        <h2>OUR SOLUTIONS</h2>

        <div className="services-desc-card">
          <p>
            What sets us apart is our attention to detail, commitment to innovation,
            and customer-first mindset. We don’t just design websites.
            We build powerful digital identities that elevate your brand and create lasting impact.
          </p>
        </div>

        <div className="service-cards">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className="service-card"
              onClick={() => openModal(service)}
            >
              <img
                src={service.img}
                alt={service.title}
                className="service-img"
              />
            </div>
          ))}
        </div>
      </section>

      {/* MODAL */}
      <div
        className={`service-modal ${modalOpen ? "show" : ""}`}
        onClick={closeModal}
      >
        {activeService && (
          <div
            className="service-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>{activeService.title}</h3>
            <p>{activeService.desc}</p>
          </div>
        )}
      </div>

      {/* CSS */}
      <style>{`
        .services, .work, .about, .contact {
          padding: 80px 20px;
          text-align: center;
        }

        .services h2 {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 30px;
          color: #001f3f;
        }

        .services-desc-card {
          background: linear-gradient(135deg, #cce6ff, #99ccff);
          padding: 30px 25px;
          border-radius: 16px;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
          max-width: 1100px;
          width: calc(100% - 40px);
          margin: 0 auto 40px;
          color: #001f3f;
          font-weight: 550;
          transition: 0.3s ease;
        }

        .services-desc-card p {
          font-size: 1.1rem;
          line-height: 1.6;
        }

        .services-desc-card:hover {
          transform: translateY(-4px) scale(1.01);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }

        .service-cards {
          display: flex;
          gap: 40px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .service-card {
          width: 350px;
          height: 300px;
          border-radius: 14px;
          overflow: hidden;
          cursor: pointer;
          transition: 0.3s;
        }

        .service-card:hover {
          transform: scale(1.05);
        }

        .service-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          border-radius: inherit;
        }

        /* MODAL */
        .service-modal {
          position: fixed;
          inset: 0;
          display: none;
          justify-content: center;
          align-items: center;
          background: rgba(0,0,0,0.5);
          z-index: 1000;
        }

        .service-modal.show {
          display: flex;
        }

        .service-modal-content {
          background: linear-gradient(135deg,#cce6ff,#99ccff);
          padding: 30px 25px;
          border-radius: 16px;
          max-width: 500px;
          width: 90%;
          text-align: center;
          color: #001f3f;
          font-weight: 500;
          box-shadow: 0 8px 30px rgba(0,0,0,0.2);
          transform: scale(0.7);
          opacity: 0;
          animation: modalPop 0.3s forwards;
        }

        @keyframes modalPop {
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
};

export default Services;
