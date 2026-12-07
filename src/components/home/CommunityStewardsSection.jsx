import { Link } from "react-router-dom";

export default function CommunityStewardsSection() {
  return (
    <section
      className="bg-white w-100 overflow-hidden"
      style={{
        paddingTop: "clamp(2.5rem, 5vw, 4.5rem)",
        paddingBottom: "clamp(3.5rem, 6vw, 5.5rem)",
      }}
    >
      <div className="container" style={{ maxWidth: "1240px" }}>
        {/* Desktop Asymmetric Overlapping Photo & White Panel Layout */}
        <div
          className="position-relative d-none d-lg-block w-100"
          style={{ minHeight: "560px" }}
        >
          {/* Tall Right-Aligned Squared Photograph (PADIC Eco-Guards at Cross River National Park) */}
          <div
            className="position-relative overflow-hidden"
            style={{
              marginLeft: "350px",
              height: "560px",
              backgroundColor: "#10260e",
              borderRadius: "0px",
            }}
          >
            <img
              src="/assets/images/team/padic-eco-guards-elephant-monument.jpg"
              alt="PADIC-Africa Community Eco-Guards and Leadership at Cross River National Park"
              className="w-100 h-100 object-fit-cover"
              style={{
                objectPosition: "center 30%",
                filter: "brightness(0.98) contrast(1.03)",
              }}
            />
          </div>

          {/* Left Crisp White Overlapping Content Block */}
          <div
            className="position-absolute bg-white d-flex flex-column justify-content-center"
            style={{
              top: "26px",
              bottom: "0",
              left: "0",
              width: "400px",
              padding: "44px 44px 44px 12px",
              zIndex: 3,
            }}
          >
            <h2
              className="fw-bold mb-4"
              style={{
                color: "#EB6100",
                fontSize: "clamp(2.4rem, 3.4vw, 3.2rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                fontFamily: "'Roboto', sans-serif",
                fontWeight: 800,
              }}
            >
              Working Together
              <br />
              for Wildlife
            </h2>

            <p
              className="mb-4"
              style={{
                color: "#222222",
                fontSize: "0.98rem",
                lineHeight: 1.7,
                maxWidth: "330px",
              }}
            >
              Explore how we unite indigenous forest stewards, equip community Eco-Guards, and collaborate closely with Cross River National Park to strengthen buffer-zone defense and amplify landscape protection through our trusted grassroots network.
            </p>

            <div className="pt-2">
              <Link
                to="/about"
                className="btn fw-semibold text-white d-inline-flex align-items-center justify-content-center text-decoration-none shadow-none"
                style={{
                  backgroundColor: "#6CA121",
                  border: "none",
                  borderRadius: "2px",
                  padding: "11px 24px",
                  fontSize: "0.92rem",
                  letterSpacing: "0.02em",
                  transition: "background-color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
              >
                Our Community
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Stacked View */}
        <div className="d-lg-none bg-white">
          <div className="overflow-hidden mb-4" style={{ aspectRatio: "4 / 3" }}>
            <img
              src="/assets/images/team/padic-eco-guards-elephant-monument.jpg"
              alt="PADIC-Africa Community Eco-Guards and Leadership at Cross River National Park"
              className="w-100 h-100 object-fit-cover"
              style={{ objectPosition: "center 30%" }}
            />
          </div>
          <div className="px-1">
            <h2
              className="fw-bold mb-3"
              style={{
                color: "#EB6100",
                fontSize: "2.25rem",
                lineHeight: 1.1,
                fontFamily: "'Roboto', sans-serif",
                fontWeight: 800,
              }}
            >
              Working Together for Wildlife
            </h2>
            <p className="mb-4" style={{ color: "#222222", fontSize: "0.98rem", lineHeight: 1.68 }}>
              Explore how we unite indigenous forest stewards, equip community Eco-Guards, and collaborate closely with Cross River National Park to strengthen buffer-zone defense and amplify landscape protection through our trusted grassroots network.
            </p>
            <Link
              to="/about"
              className="btn fw-semibold text-white d-inline-flex align-items-center justify-content-center text-decoration-none"
              style={{
                backgroundColor: "#6CA121",
                border: "none",
                borderRadius: "2px",
                padding: "10px 24px",
                fontSize: "0.92rem",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
            >
              Our Community
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
