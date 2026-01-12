
import React, { useEffect, useState } from "react";

const Header = () => {
  const [hoverLink, setHoverLink] = useState(null);
  const [hoverBtn, setHoverBtn] = useState(false);

  /* GLOBAL BODY STYLES + SMOOTH SCROLL */
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.fontFamily = "'Poppins', sans-serif";

    document.body.style.lineHeight = "1.6";
    document.body.style.color = "#333";
    document.body.style.minHeight = "100vh";
    document.body.style.background =
      "linear-gradient(270deg, #e3baff, #b9d3ff, #f3caef)";
    document.body.style.backgroundSize = "600% 600%";
    document.body.style.animation = "gradientBG 20s ease infinite";

    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  const navItems = [
    { label: "Services", link: "#services" },
    { label: "Our Projects", link: "#work" },
    { label: "About Us", link: "#about" },
    { label: "Contact Us", link: "#contact" },
  ];

  return (
    <>
      {/* KEYFRAMES */}
      <style>
        {`
          @keyframes gradientBG {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>

      <header style={styles.header}>
        {/* LOGO */}
        <div>
          <img
            src="/assets/Carlosha logo2.png"
            alt="Carlosha Logo"
            style={styles.logo}
          />
        </div>

        {/* NAVIGATION */}
        <nav>
          <ul style={styles.navList}>
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.link}
                  style={{
                    ...styles.navLink,
                    color: hoverLink === index ? "#7bfffd" : "white",
                  }}
                  onMouseEnter={() => setHoverLink(index)}
                  onMouseLeave={() => setHoverLink(null)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA BUTTON */}
        <a
          href="#contact"
          style={{
            ...styles.button,
            background: hoverBtn ? "#0056b3" : "#007BFF",
            transform: hoverBtn ? "scale(1.05)" : "scale(1)",
          }}
          onMouseEnter={() => setHoverBtn(true)}
          onMouseLeave={() => setHoverBtn(false)}
        >
          Get in touch
        </a>
      </header>
    </>
  );
};

export default Header;

/* INLINE STYLES */
const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 50px",
    background: "#001f3f",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    height: "110px",
  },

  navList: {
    listStyle: "none",
    display: "flex",
    gap: "22px",
    margin: 0,
    padding: 0,
  },

  navLink: {
    textDecoration: "none",
    fontSize: "1.2rem",
    fontWeight: 600,
    transition: "0.3s",
  },

  button: {
    color: "white",
    padding: "12px 24px",
    borderRadius: "6px",
    textDecoration: "none",
    fontSize: "1.1rem",
    fontWeight: 600,
    transition: "0.3s",
  },

  logo: {
    height: "100px",
    width: "auto",
    cursor: "pointer",
    display: "block",
    marginTop: "-10px",
    marginBottom: "-10px",
  },
};
