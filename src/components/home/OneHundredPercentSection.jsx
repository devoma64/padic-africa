import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function OneHundredPercentSection() {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate progress as section scrolls through viewport
      // 0 when section enters from bottom, 1 when it reaches center/top
      const start = windowHeight;
      const end = windowHeight * 0.2;
      const current = rect.top;

      let progress = (start - current) / (start - end);
      progress = Math.max(0, Math.min(1, progress));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Compute smooth transform values based on scroll
  // Starts slightly inset/scaled (94% width, scale 0.96) and expands to full 100% edge-to-edge as you scroll in
  const scale = 0.94 + scrollProgress * 0.06;
  const borderRadius = `${Math.max(0, (1 - scrollProgress) * 32)}px`;
  const bgPosY = `${50 + (scrollProgress - 0.5) * 20}%`;
  const textTranslateY = `${(1 - scrollProgress) * 24}px`;
  const opacity = 0.6 + scrollProgress * 0.4;

  return (
    <section
      ref={sectionRef}
      className="position-relative overflow-hidden w-100 d-flex flex-column justify-content-center align-items-center text-center"
      style={{
        minHeight: "100vh",
        backgroundColor: "#162521", // Seamless matching dark green instead of blue
        padding: "0",
      }}
    >
      {/* Expanding Interactive Card Frame */}
      <div
        className="w-100 h-100 position-relative d-flex flex-column justify-content-center align-items-center transition-all"
        style={{
          minHeight: "100vh",
          width: "100%",
          backgroundColor: "#162521",
          backgroundImage: "url('/assets/images/backgrounds/rainforest-canopy-pattern.svg')",
          backgroundRepeat: "repeat",
          backgroundSize: "380px auto",
          backgroundPosition: `center ${bgPosY}`,
          backgroundAttachment: "fixed", // Parallax effect
          borderRadius: "0px",
          transform: `scale(${scale})`,
          transition: "transform 0.1s ease-out",
          padding: "clamp(80px, 12vh, 140px) clamp(20px, 5vw, 60px)",
        }}
      >
        {/* Subtle Dark Radial Overlay to ensure text legibility */}
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(22, 37, 33, 0.25) 0%, rgba(22, 37, 33, 0.92) 100%)",
            borderRadius: borderRadius,
            zIndex: 1,
            pointerEvents: "none",
          }}
        ></div>

        {/* Dynamic Content Block with Subtle Scroll Transform */}
        <div
          className="container position-relative my-auto"
          style={{
            zIndex: 2,
            transform: `translateY(${textTranslateY})`,
            opacity: opacity,
            transition: "transform 0.15s ease-out, opacity 0.15s ease-out",
          }}
        >
          <div className="row justify-content-center">
            <div className="col-12 col-lg-11 col-xl-10">

              {/* Massive 100% Power Display */}
              <h2
                className="text-white fw-black mb-3"
                style={{
                  fontSize: "clamp(6.5rem, 19vw, 15.5rem)",
                  lineHeight: 0.85,
                  letterSpacing: "-0.045em",
                  fontWeight: 900,
                  fontFamily: "'Roboto', sans-serif",
                  textShadow: "0 8px 40px rgba(0, 0, 0, 0.5)",
                }}
              >
                100%
              </h2>

              {/* Exact Subtitle Statement from WCN */}
              <p
                className="text-white fw-bold mx-auto mb-4"
                style={{
                  fontSize: "clamp(1.4rem, 2.9vw, 2.6rem)",
                  lineHeight: 1.25,
                  maxWidth: "880px",
                  letterSpacing: "-0.015em",
                  color: "rgba(255, 255, 255, 0.98)",
                  fontWeight: 700,
                }}
              >
                of every designated dollar goes to protecting the forest and wildlife.
              </p>

              {/* Dual Action Rounded Pill Buttons */}
              <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 pt-3">
                {/* [ See How → ] Orange Pill */}
                <Link
                  to="/approach"
                  className="btn fw-bold d-inline-flex align-items-center justify-content-center text-decoration-none shadow-sm transition-all"
                  style={{
                    backgroundColor: "#f49c55",
                    color: "#162521",
                    border: "none",
                    borderRadius: "50px",
                    padding: "14px 34px",
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    letterSpacing: "0.01em",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f18244";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#f49c55";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <span>See How</span>
                  <span
                    className="ms-2 d-inline-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: "24px",
                      height: "24px",
                      backgroundColor: "#162521",
                      color: "#f49c55",
                    }}
                  >
                    <iconify-icon icon="lucide:arrow-right" style={{ fontSize: "14px" }}></iconify-icon>
                  </span>
                </Link>

                {/* [ Donate now → ] White Outline Pill */}
                <Link
                  to="/donate"
                  className="btn fw-semibold text-white d-inline-flex align-items-center justify-content-center text-decoration-none transition-all"
                  style={{
                    backgroundColor: "transparent",
                    border: "1.5px solid rgba(255, 255, 255, 0.85)",
                    borderRadius: "50px",
                    padding: "14px 36px",
                    fontSize: "1.05rem",
                    letterSpacing: "0.01em",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
                    e.currentTarget.style.borderColor = "#ffffff";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.85)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <span>Donate now</span>
                  <span
                    className="ms-2 d-inline-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: "24px",
                      height: "24px",
                      backgroundColor: "rgba(255, 255, 255, 0.2)",
                      color: "#ffffff",
                    }}
                  >
                    <iconify-icon icon="lucide:arrow-right" style={{ fontSize: "14px" }}></iconify-icon>
                  </span>
                </Link>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
