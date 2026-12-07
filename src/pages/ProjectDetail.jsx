import { useParams, Link } from "react-router-dom";
import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";
import { projectsData } from "../data/projectsData";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === id) || projectsData[0];

  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbGreenHover = "#5b891c";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  return (
    <div className="bg-white">
      <BannerInner
        title={project.title}
        subtitle={`${project.funder} • ${project.location}`}
        bgImage={project.image}
      />

      <section className="py-5" style={{ paddingTop: "3.5rem" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="mb-4">
            <Link
              to="/projects"
              className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
              style={{
                backgroundColor: gbGreen,
                border: "none",
                borderRadius: "6rem",
                padding: "0.6rem 1.4rem",
                fontFamily: slabFont,
                fontSize: "0.9rem",
                transition: "background-color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
            >
              <iconify-icon icon="lucide:arrow-left" className="fs-6"></iconify-icon>
              <span>Back to All Programs</span>
            </Link>
          </div>

          <div className="row g-5 align-items-start">
            <div className="col-12 col-lg-8">
              <div className="overflow-hidden shadow-sm mb-4" style={{ borderRadius: "4px", aspectRatio: "4 / 3" }}>
                <img src={project.image} alt={project.title} className="w-100 h-100 object-fit-cover" />
              </div>

              <h2
                className="fw-bold mb-3"
                style={{ fontFamily: slabFont, color: gbEarth, fontSize: "clamp(1.65rem, 3vw, 2.2rem)" }}
              >
                Program Overview
              </h2>
              <p className="mb-4" style={{ fontSize: "1.06rem", lineHeight: 1.72, color: "#333333" }}>
                {project.summary}
              </p>

              <h3 className="fw-bold mb-3" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.4rem" }}>
                Core Strategic Objectives
              </h3>
              <ul className="list-unstyled d-flex flex-column gap-3 mb-4">
                {project.objectives.map((obj, idx) => (
                  <li key={idx} className="d-flex align-items-start gap-3" style={{ color: "#333333", fontSize: "1rem", lineHeight: 1.65 }}>
                    <iconify-icon
                      icon="lucide:check-circle"
                      className="fs-5 mt-1 flex-shrink-0"
                      style={{ color: gbGreen }}
                    ></iconify-icon>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>

              <h3 className="fw-bold mb-3" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.4rem" }}>
                Key Outcomes &amp; Achievements
              </h3>
              <div
                className="p-4"
                style={{
                  backgroundColor: gbSage,
                  borderRadius: "6px",
                  borderLeft: `4px solid ${gbGreen}`,
                  color: "#2c2c2c",
                  fontSize: "1.02rem",
                  lineHeight: 1.7,
                }}
              >
                {project.achievements}
              </div>
            </div>

            <div className="col-12 col-lg-4">
              <div
                className="p-4 p-lg-5 sticky-top"
                style={{
                  top: "105px",
                  backgroundColor: gbSage,
                  borderRadius: "6px",
                  boxShadow: "0 10px 28px rgba(16, 38, 14, 0.05)",
                }}
              >
                <h4 className="fw-bold mb-4" style={{ fontFamily: slabFont, color: gbEarth, fontSize: "1.28rem" }}>
                  Project Information
                </h4>
                <div className="d-flex flex-column gap-3">
                  <div className="pb-3" style={{ borderBottom: "1px solid rgba(16, 38, 14, 0.1)" }}>
                    <small className="d-block mb-1" style={{ color: "#5c4a42" }}>Funder / Donor Partner</small>
                    <strong style={{ color: "#10260e" }}>{project.funder}</strong>
                  </div>
                  <div className="pb-3" style={{ borderBottom: "1px solid rgba(16, 38, 14, 0.1)" }}>
                    <small className="d-block mb-1" style={{ color: "#5c4a42" }}>Timeline</small>
                    <strong style={{ color: "#10260e" }}>{project.period}</strong>
                  </div>
                  <div className="pb-3" style={{ borderBottom: "1px solid rgba(16, 38, 14, 0.1)" }}>
                    <small className="d-block mb-1" style={{ color: "#5c4a42" }}>Geographic Location</small>
                    <strong style={{ color: "#10260e" }}>{project.location}</strong>
                  </div>
                  <div>
                    <small className="d-block mb-1" style={{ color: "#5c4a42" }}>Focus Area</small>
                    <strong style={{ color: gbGreen }}>{project.category}</strong>
                  </div>
                </div>

                <div className="pt-4 mt-4" style={{ borderTop: "1px solid rgba(16, 38, 14, 0.1)" }}>
                  <Link
                    to="/donate"
                    className="btn w-100 fw-semibold text-white d-inline-flex align-items-center justify-content-center gap-2 text-decoration-none"
                    style={{
                      backgroundColor: gbGreen,
                      border: "none",
                      borderRadius: "6rem",
                      padding: "0.85rem 1.5rem",
                      fontFamily: slabFont,
                      fontSize: "0.95rem",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
                  >
                    <span>Support This Work</span>
                    <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EditorialCallout
        title="Scale Verifiable Community Conservation"
        beforeHighlight="Every program we implement is rooted in village accountability so "
        highlightText="forest protection and rural livelihoods reinforce one another"
        afterHighlight=" across Cross River State."
        primaryLabel="Donate Now"
        primaryTo="/donate"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </div>
  );
}
