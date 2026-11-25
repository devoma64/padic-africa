import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function HeroBanner() {
  // Curated African Wildlife & Nigerian Rainforest Canopy Video Playlist
  const videoList = [
    "/assets/images/backgrounds/wcn-hero-wildlife.mp4",        // African wildlife & savannah landscapes (elephants, big cats, plains)
    "/assets/images/backgrounds/smacon-hero-video.mp4",        // Dense Nigerian tropical rainforest canopy & aerial flight
  ];
  const [currentVideoIdx, setCurrentVideoIdx] = useState(0);

  // Auto-switch to next video when current one finishes
  const handleVideoEnded = () => {
    setCurrentVideoIdx((prev) => (prev + 1) % videoList.length);
  };

  return (
    <section
      className="position-relative overflow-hidden d-flex flex-column justify-content-center align-items-center text-center w-100"
      style={{
        minHeight: "100vh",
        paddingTop: "120px",
        paddingBottom: "80px",
        backgroundColor: "#0C1614",
      }}
    >
      {/* 1. Background Video Layer - Fullscreen looped playback */}
      <video
        key={videoList[currentVideoIdx]}
        autoPlay
        loop={videoList.length === 1}
        muted
        playsInline
        onEnded={handleVideoEnded}
        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        style={{
          zIndex: 0,
          filter: "brightness(0.78) contrast(1.1)",
        }}
      >
        <source src={videoList[currentVideoIdx]} type="video/mp4" />
      </video>

      {/* 2. Cinematic Gradient Overlay (Dark Green Wash) */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "linear-gradient(180deg, rgba(12, 22, 20, 0.65) 0%, rgba(22, 37, 33, 0.45) 50%, rgba(12, 22, 20, 0.90) 100%)",
          zIndex: 1,
        }}
      ></div>

      {/* 3. Hero Center Content - WCN Primary Statement */}
      <div className="container position-relative my-auto" style={{ zIndex: 2 }}>
        <div className="row justify-content-center">
          <div className="col-12 col-lg-11 col-xl-10">


            {/* Massive Cinematic Headline */}
            <h1
              className="text-white fw-bold mb-3"
              style={{
                fontSize: "clamp(2.6rem, 6.2vw, 5.2rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                fontFamily: "'Roboto', sans-serif",
                textShadow: "0 4px 24px rgba(0, 0, 0, 0.6)",
              }}
            >
              Defending Nigeria’s Last Pristine Canopies Through Indigenous Stewardship.
            </h1>

            {/* Subtitle Narrative */}
            <p
              className="text-white-50 mx-auto mb-4"
              style={{
                fontSize: "clamp(1.05rem, 1.8vw, 1.35rem)",
                lineHeight: 1.5,
                maxWidth: "800px",
                color: "rgba(255, 255, 255, 0.88)",
              }}
            >
              Protecting 80,000+ hectares across the Cross River rainforest corridor with community-led eco-guards, customary by-laws, and sustainable forest livelihoods.
            </p>

            {/* WCN Pill Action Buttons */}
            <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 pt-2">
              <Link
                to="/approach"
                className="btn fw-semibold text-white d-inline-flex align-items-center justify-content-center text-decoration-none transition-all"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  border: "1.5px solid rgba(255, 255, 255, 0.85)",
                  borderRadius: "50px",
                  padding: "13px 32px",
                  fontSize: "1rem",
                  letterSpacing: "0.01em",
                  backdropFilter: "blur(6px)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
                  e.currentTarget.style.borderColor = "#ffffff";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.08)";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.85)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <span>Our Approach</span>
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

              <Link
                to="/donate"
                className="btn fw-bold d-inline-flex align-items-center justify-content-center text-decoration-none shadow-sm transition-all"
                style={{
                  backgroundColor: "#f49c55",
                  color: "#162521",
                  border: "none",
                  borderRadius: "50px",
                  padding: "13px 34px",
                  fontSize: "1rem",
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
                <span>Donate Now</span>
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
            </div>

          </div>
        </div>
      </div>

      {/* 4. Bottom Video Navigation / Scroll Indicator */}
      <div
        className="position-absolute bottom-0 start-50 translate-middle-x mb-3 text-center"
        style={{ zIndex: 3 }}
      >
        <span className="text-white-50 fs-8 d-block mb-1 text-uppercase letter-spacing-1">Scroll to Explore</span>
        <iconify-icon icon="lucide:chevron-down" className="text-white fs-5 animate-bounce"></iconify-icon>
      </div>
    </section>
  );
}
