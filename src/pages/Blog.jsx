import { useState } from "react";
import { Link } from "react-router-dom";
import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";
import { blogData } from "../data/blogData";

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const fontStack = "'Roboto', sans-serif";
  const gbGreen = "#6CA121";
  const gbGreenHover = "#5b891c";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const categories = ["All", ...Array.from(new Set(blogData.map((p) => p.category)))];
  const filteredPosts =
    selectedCategory === "All"
      ? blogData
      : blogData.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-white">
      <BannerInner
        titleTop="FIELD DISPATCHES &"
        titleAccent="CONSERVATION NEWS"
      />

      <section className="py-5" style={{ paddingTop: "3.75rem" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          {/* Clean Intro + Category Filter Bar */}
          <div className="text-center mx-auto mb-4" style={{ maxWidth: "740px" }}>
            <h2
              className="fw-bold mb-2"
              style={{
                fontFamily: fontStack,
                color: gbEarth,
                fontSize: "clamp(1.75rem, 3.2vw, 2.45rem)",
              }}
            >
              Stories From Cross River State
            </h2>
            <p className="mb-4" style={{ color: "#4a4a4a", fontSize: "1rem", lineHeight: 1.65 }}>
              Field reports, community workshops, Eco-Guard trainings, interviews, and project
              impact documentation from PADIC-Africa’s conservation archive.
            </p>
          </div>

          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className="btn fw-semibold px-3 py-2"
                  style={{
                    backgroundColor: active ? gbGreen : gbSage,
                    color: active ? "#ffffff" : gbEarth,
                    border: "1px solid rgba(108, 161, 33, 0.25)",
                    borderRadius: "6rem",
                    fontFamily: fontStack,
                    fontSize: "0.86rem",
                    transition: "all 0.2s ease",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* 2-Column Squared Editorial Article Grid */}
          <div className="row g-4 align-items-stretch">
            {filteredPosts.map((post) => (
              <div key={post.id} className="col-12 col-md-6 d-flex">
                <article
                  className="w-100 d-flex flex-column overflow-hidden"
                  style={{
                    backgroundColor: gbSage,
                    borderRadius: "6px",
                    boxShadow: "0 10px 28px rgba(16, 38, 14, 0.05)",
                  }}
                >
                  <Link
                    to={`/blog/${post.id}`}
                    className="d-block text-decoration-none"
                    style={{ aspectRatio: "16 / 10", overflow: "hidden", backgroundColor: "#dce5d9" }}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-100 h-100 object-fit-cover"
                      style={{ transition: "transform 0.45s ease" }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    />
                  </Link>

                  <div className="p-4 p-lg-5 d-flex flex-column flex-grow-1 justify-content-between">
                    <div>
                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                        <span className="fw-semibold" style={{ color: gbGreen, fontSize: "0.84rem" }}>
                          {post.category} &bull; {post.date}
                        </span>
                        <span style={{ color: "#5c685e", fontSize: "0.8rem", fontWeight: 500 }}>
                          {post.readTime}
                        </span>
                      </div>

                      <h3
                        className="fw-bold mb-3"
                        style={{
                          fontFamily: fontStack,
                          color: gbEarth,
                          fontSize: "1.28rem",
                          lineHeight: 1.32,
                        }}
                      >
                        <Link
                          to={`/blog/${post.id}`}
                          className="text-decoration-none"
                          style={{ color: gbEarth }}
                        >
                          {post.title}
                        </Link>
                      </h3>

                      <p
                        className="mb-4"
                        style={{ color: "#3a3a3a", fontSize: "0.95rem", lineHeight: 1.65 }}
                      >
                        {post.summary}
                      </p>
                    </div>

                    <div
                      className="d-flex align-items-center justify-content-between flex-wrap gap-3 pt-3"
                      style={{ borderTop: "1px solid rgba(16, 38, 14, 0.08)" }}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <span
                          className="rounded-circle d-inline-flex align-items-center justify-content-center bg-white flex-shrink-0"
                          style={{
                            width: "36px",
                            height: "36px",
                            border: "1px solid rgba(108, 161, 33, 0.3)",
                            padding: "4px",
                          }}
                        >
                          <img
                            src="/assets/images/logos/padic-icon-192.png"
                            alt="PADIC-Africa"
                            className="w-100 h-100 object-fit-contain"
                          />
                        </span>
                        <div>
                          <strong className="d-block" style={{ color: "#10260e", fontSize: "0.84rem" }}>
                            {post.author}
                          </strong>
                          <small style={{ color: "#5c685e", fontSize: "0.76rem" }}>
                            {post.authorRole}
                          </small>
                        </div>
                      </div>

                      <Link
                        to={`/blog/${post.id}`}
                        className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
                        style={{
                          backgroundColor: gbGreen,
                          border: "none",
                          borderRadius: "6rem",
                          padding: "0.62rem 1.35rem",
                          fontFamily: fontStack,
                          fontSize: "0.88rem",
                          transition: "background-color 0.25s ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
                      >
                        <span>{post.downloadUrl ? "View Report" : "Read Story"}</span>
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
        title="Stay Connected With Our Field Missions"
        beforeHighlight="Every story reflects the courage of rural communities who "
        highlightText="choose rainforest stewardship over short-term timber extraction"
        afterHighlight=". Help amplify their impact across Cross River State."
        primaryLabel="Support Frontline Conservation"
        primaryTo="/donate"
        secondaryLabel="Contact Press & Media"
        secondaryTo="/contact"
      />
    </div>
  );
}
