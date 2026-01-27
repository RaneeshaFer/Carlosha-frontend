import React, { useEffect, useRef } from "react";

const Hero = () => {
  const typingRef = useRef(null);
  const started = useRef(false); 

  /* TYPING EFFECT */
  useEffect(() => {
   
      if (started.current) return;   // ✅ STOP second run
      started.current = true; 
    const text = "CRAFTING LUXURY DIGITAL EXPERIENCES";
    let i = 0;
    const speed = 100;

    const typeWriter = () => {
      if (!typingRef.current) return;

      if (i < text.length) {
        typingRef.current.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
      } else {
        setTimeout(() => {
          if (typingRef.current) typingRef.current.innerHTML = "";
          i = 0;
          typeWriter();
        }, 2000);
      }
    };

    typeWriter();
  }, []);

  return (
    <>
      {/* KEYFRAMES + GLOBAL HERO CSS */}
      <style>
  {`
    @keyframes breezeSway {
      0% { transform: perspective(1000px) scale(1); }
      50% { transform: perspective(1000px) scale(1.06) translate(10px, -10px); }
      100% { transform: perspective(1000px) scale(1); }
    }

    @keyframes gradientMove {
      0% { background-position:0% 50%; }
      50% { background-position:100% 50%; }
      100% { background-position:0% 50%; }
    }

    @keyframes floatBounce {
      0% { transform: translateY(0); }
      50% { transform: translateY(-25px); }
      100% { transform: translateY(0); }
    }

    /* 📱 RESPONSIVE FIX */
    @media (max-width: 768px) {
      .typing-text {
        white-space: normal;
        font-size: 1.8rem;
        line-height: 1.3;
      }
    }

    @media (max-width: 480px) {
      .typing-text {
        font-size: 1.4rem;
      }
    }
  `}
</style>


      <section style={styles.hero}>
        {/* HERO IMAGES */}
        <div style={styles.heroImages}>
          <img src="/assets/Hero1.png" style={{ ...styles.layer, animationDuration: "18s" }} />
          <img src="/assets/Hero2.png" style={{ ...styles.layer, animationDuration: "20s" }} />
          <img src="/assets/Hero4.png" style={{ ...styles.layer, animationDuration: "22s" }} />
        </div>

        {/* GRADIENT OVERLAY */}
        <div style={styles.heroGradient}></div>

        {/* FLOATING LOGOS */}
        <div style={styles.floatingLogos}>
          {logos.map((logo, i) => (
            <img
              key={i}
              src={logo.src}
              alt={logo.alt}
              style={{
                ...styles.logo,
                top: logo.top,
                left: logo.left,
                animationDuration: logo.duration,
              }}
            />
          ))}
        </div>

        {/* HERO TEXT */}
        <div style={styles.heroOverlay}>
        <h1
  ref={typingRef}
  className="typing-text"
  style={styles.typingText}
></h1>

          <p style={styles.subheading}>
            CREATIVE, RESPONSIVE, AND TAILORED SOLUTIONS TO GROW YOUR ONLINE PRESENCE.
          </p>
          <a href="#services" style={styles.ctaBtn}>Get Started</a>
        </div>
      </section>
    </>
  );
};

export default Hero;

/* LOGO DATA */
const logos = [
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", alt: "Java", top: "10%", left: "10%", duration: "6s" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", alt: "Python", top: "20%", left: "70%", duration: "5s" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg", alt: "PHP", top: "35%", left: "10%", duration: "7s" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", alt: "HTML", top: "60%", left: "80%", duration: "6.5s" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", alt: "CSS", top: "75%", left: "20%", duration: "5.5s" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", alt: "JS", top: "75%", left: "50%", duration: "6.2s" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", alt: "React", top: "30%", left: "85%", duration: "5.8s" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", alt: "Node", top: "15%", left: "40%", duration: "7.2s" },
];

/* INLINE STYLES */
const styles = {
  hero: {
    position: "relative",
    height: "80vh",
    overflow: "hidden",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    textAlign: "center",
  },

  heroImages: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 0,
  },

  layer: {
    position: "absolute",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    top: 0,
    left: 0,
    animation: "breezeSway ease-in-out infinite alternate",
  },
  

  heroGradient: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(120deg,#6a11cb,#0d3b8a,#2575fc)",
    backgroundSize: "400% 400%",
    animation: "gradientMove 15s ease infinite",
    opacity: 0.5,
    zIndex: 2,
  },

  floatingLogos: {
    position: "absolute",
    inset: 0,
    zIndex: 4,
    pointerEvents: "none",
  },

  logo: {
    position: "absolute",
    width: "60px",
    opacity: 0.85,
    animation: "floatBounce infinite linear",
  },

  heroOverlay: {
    position: "relative",
    zIndex: 5,
    maxWidth: "900px",
  },

  typingText: {
    fontSize: "2.6rem",
    fontWeight: 700,
    fontFamily: "Poppins, sans-serif",
    color: "#ABDCF2",
    textShadow: "2px 2px 12px rgba(0,0,0,0.7)",
        // ✅ prevent line break
    overflow: "hidden", 
  
  },

  subheading: {
    fontSize: "1.2rem",
    marginBottom: "20px",
    color: "#cce6ff",
    textShadow: "1px 1px 8px rgba(0,0,0,0.6)",
  },

  ctaBtn: {
    display: "inline-block",
    padding: "12px 30px",
    background: "#0b012e",
    color: "#fff",
    borderRadius: "30px",
    fontSize: "1.1rem",
    textDecoration: "none",
    transition: "0.3s",
  },
};
