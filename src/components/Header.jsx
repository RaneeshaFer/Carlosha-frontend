import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const navItems = [
    { label: "Services", link: "#services" },
    { label: "Our Projects", link: "#work" },
    { label: "About Us", link: "#about" },
    { label: "Contact Us", link: "#contact" },
  ];

  return (
    <>
      <header style={styles.header}>
        <img
          src="/assets/Carlosha logo2.png"
          alt="Carlosha Logo"
          style={styles.logo}
        />

        {!isMobile && (
          <>
            <nav>
              <ul style={styles.navList}>
                {navItems.map((item, index) => (
                  <li key={index}>
                    <a
                      href={item.link}
                      style={{
                        ...styles.navLink,
                        color:
                          window.location.hash === item.link
                            ? "#7bfffd"
                            : "white",
                      }}
                      onMouseEnter={(e) => (e.target.style.color = "#7bfffd")}
                      onMouseLeave={(e) => (e.target.style.color = "white")}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <a href="#contact" style={styles.button}>
              Get in touch
            </a>
          </>
        )}

        {isMobile && (
          <button onClick={() => setIsOpen(!isOpen)} style={styles.toggleBtn}>
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        )}
      </header>

      {isMobile && isOpen && (
        <div style={styles.mobileMenu}>
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.link}
              style={styles.mobileLink}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            style={styles.mobileButton}
            onClick={() => setIsOpen(false)}
          >
            Get in touch
          </a>
        </div>
      )}
    </>
  );
};

export default Header;

// Styles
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
    flexWrap: "wrap", // ✅ prevent header wrapping
  },

  logo: {
    height: "80px",
    flexShrink: 0,
  },

  navList: {
    listStyle: "none",
    display: "flex",
    gap: "22px",
    margin: 0,
    padding: 0,
    flexWrap: "wrap", // ✅ wrap links if needed
  },

  navLink: {
    textDecoration: "none",
    fontSize: "1.1rem", // slightly smaller to avoid wrapping
    fontWeight: 600,
    color: "white",
    transition: "color 0.3s",
  },

  button: {
    color: "white",
    padding: "12px 24px",
    borderRadius: "6px",
    textDecoration: "none",
    fontSize: "1rem",
    fontWeight: 600,
    background: "#007BFF",
    flexShrink: 0,
  },

  toggleBtn: {
    background: "none",
    border: "none",
    color: "white",
    cursor: "pointer",
  },

  mobileMenu: {
    position: "fixed",
    top: "110px",
    left: 0,
    width: "100%",
    background: "#001f3f",
    display: "flex",
    flexDirection: "column",
    padding: "20px",
    gap: "18px",
    zIndex: 999,
  },

  mobileLink: {
    color: "white",
    textDecoration: "none",
    fontSize: "1.3rem",
    fontWeight: 600,
    padding: "10px",
    borderRadius: "6px",
    transition: "background 0.3s",
    // ✅ light blue hover effect
    ":hover": {
      background: "#7bfffd33",
      color: "#007BFF",
    },
  },

  mobileButton: {
    background: "#007BFF",
    color: "white",
    padding: "14px",
    textAlign: "center",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: 600,
    transition: "background 0.3s",
    ":hover": {
      background: "#0056b3",
    },
  },
};
