import { useState } from "react";
import { Link } from "react-router-dom";
import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";
import { projectsData } from "../data/projectsData";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbGreenHover = "#5b891c";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const categories = [
    "All",
    "Biodiversity Conservation",
    "Habitat & Species Conservation",
    "Climate Resilience & REDD+",
    "Policy & Environmental Justice",
    "Sustainable Livelihoods",
  ];

  const filtered =
    filter === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  return (
    <div className="bg-white">
      <BannerInner
        title="Conservation & Livelihood Programs"
        subtitle="Field-verified initiatives linking primary rainforest protection, primate sanctuaries, and dignified rural enterprise across Cross River State."
        bgImage="/assets/images/nursery/community-nursery-tending.jpg"
      />

      <section className="py-5" style={{ paddingTop: "3.5rem" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          {/* Clean Filter Pills */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {categories.map((c) => {
              const active = filter === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  className="btn fw-semibold px-3 py-2"
                  style={{
                    backgroundColor: active ? gbGreen : gbSage,
                    color: active ? "#ffffff" : gbEarth,
                    border: "1px solid rgba(108, 161, 33, 0.25)",
                    borderRadius: "6rem",
                    fontFamily: slabFont,
                    fontSize: "0.86rem",
                    transition: "all 0.2s ease",
                  }}
                >
                  {c}
                </button>
              );
            })}
          </div>

          {/* 2-Column Squared Editorial Cards */}
          <div className="row g-4 align-items-stretch">
            {filtered.map((p) => (
              <div key={p.id} className="col-12 col-md-6 d-flex">
                <article
                  className="w-100 d-flex flex-column overflow-hidden"
                  style={{
                    backgroundColor: gbSage,
                    borderRadius: "6px",
                    boxShadow: "0 10px 28px rgba(16, 38, 14, 0.05)",
                  }}
                >
                  <div style={{ aspectRatio: "4 / 3", overflow: "hidden" }}>
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-100 h-100 object-fit-cover"
                      style={{ transition: "transform 0.45s ease" }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    />
                  </div>
                  <div className="p-4 p-lg-5 d-flex flex-column flex-grow-1 justify-content-between">
                    <div>
                      <p className="mb-2 fw-semibold" style={{ color: gbGreen, fontSize: "0.86rem" }}>
                        {p.funder} &bull; {p.period}
                      </p>
                      <h3
                        className="fw-bold mb-3"
                        style={{
                          fontFamily: slabFont,
                          color: gbEarth,
                          fontSize: "1.35rem",
                          lineHeight: 1.3,
                        }}
                      >
                        <Link
                          to={`/projects/${p.id}`}
                          className="text-decoration-none"
                          style={{ color: gbEarth }}
                        >
                          {p.title}
                        </Link>
                      </h3>
                      <p className="mb-3" style={{ color: "#3a3a3a", fontSize: "0.96rem", lineHeight: 1.65 }}>
                        {p.summary}
                      </p>
                      <p className="mb-4" style={{ color: "#5c4a42", fontSize: "0.86rem" }}>
                        <iconify-icon icon="lucide:map-pin" className="me-1" style={{ color: gbGreen }}></iconify-icon>
                        {p.location}
                      </p>
                    </div>

                    <div>
                      <Link
                        to={`/projects/${p.id}`}
                        className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
                        style={{
                          backgroundColor: gbGreen,
                          border: "none",
                          borderRadius: "6rem",
                          padding: "0.8rem 1.6rem",
                          fontFamily: slabFont,
                          fontSize: "0.92rem",
                          transition: "background-color 0.25s ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
                      >
                        <span>View project details</span>
                        <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EditorialCallout
        title="Partner on Grassroots Conservation Programs"
        beforeHighlight="Collaborate with PADIC-Africa to scale "
        highlightText="community-owned forest defense and sustainable agro-enterprises"
        afterHighlight=" across Cross River State’s priority biodiversity corridors."
        primaryLabel="Support Field Programs"
        primaryTo="/donate"
        secondaryLabel="Contact Our Team"
        secondaryTo="/contact"
      />
    </div>
  );
}
