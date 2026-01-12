import React from "react";

const Footer = () => {
  return (
    <>
      {/* FOOTER CSS */}
      <style>
        {`
        footer {
          background: #111;
          color: #ccc;
          padding: 15px 8%;
          font-family: 'Poppins', sans-serif;
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          text-align: center;
          flex-wrap: wrap;
          gap: 30px;
        }

        /* Footer Logo */
        .footer-logo img {
          height: 60px;
          width: auto;
          display: block;
          margin-bottom: 10px;
          cursor: pointer;
        }

        .footer-logo {
          margin-left: 100px;
        }

        /* Links */
        .footer-links {
          display: flex;
          gap: 18px;
        }

        .footer-links a {
          color: #ccc;
          text-decoration: none;
          font-size: 1rem;
          transition: 0.3s;
        }

        .footer-links a:hover {
          color: #00c6ff;
        }

        /* Contact Info */
        .footer-info p {
          margin: 4px 0;
          font-size: 1rem;
          display: flex;
          align-items: center;
        }

        .footer-info i {
          margin-right: 6px;
          color: #00c6ff;
          font-size: 1rem;
        }

        /* Socials */
        .footer-socials .follow-label {
          font-weight: bold;
          margin-bottom: 6px;
          color: white;
          font-size: 1.2rem;
        }

        .footer-socials .social-icons {
          display: flex;
          gap: 14px;
        }

        .footer-socials .social-icons a {
          font-size: 1.6rem;
          color: #00c6ff;
          transition: 0.3s;
        }

        .footer-socials .social-icons a:hover {
          color: #0099cc;
          transform: scale(1.15);
        }

        /* Bottom */
        .footer-bottom {
          text-align: center;
          font-size: 0.85rem;
          color: #777;
          margin-top: 12px;
          width: 100%;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .footer-content {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 15px;
          }

          .footer-logo {
            margin-left: 0;
          }

          .footer-links {
            flex-wrap: wrap;
            justify-content: center;
          }

          .footer-socials .social-icons {
            justify-content: center;
          }
        }
        `}
      </style>

      <footer>
        <div className="footer-content">

          {/* Column 1: Logo + Links */}
          <div className="footer-col footer-links-col">
            <div className="footer-top">
              <div className="footer-logo">
                <img src="assets/Carlosha logo2.png" alt="CARLOSHA Logo" />
              </div>

              <div className="footer-links">
                <a href="#services">Services</a>
                <a href="#work">Our Projects</a>
                <a href="#about">About Us</a>
                <a href="#contact">Contact</a>
              </div>
            </div>
          </div>

          {/* Column 2: Contact Info */}
          <div className="footer-col footer-info">
            <p><i className="fas fa-map-marker-alt"></i> 368/14D St Mary's Garden Hapugoda Kandana.</p>
            <p><i className="fas fa-envelope"></i> carloshatech@gmail.com</p>
            <p><i className="fas fa-phone-alt"></i> 070-1314700 / 0112249612</p>
          </div>

          {/* Column 3: Social Media */}
          <div className="footer-col footer-socials">
            <p className="follow-label">Follow Us</p>
            <div className="social-icons">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>

        </div>

        <p className="footer-bottom">© 2025 CARLOSHA. All rights reserved.</p>
      </footer>
    </>
  );
};

export default Footer;
