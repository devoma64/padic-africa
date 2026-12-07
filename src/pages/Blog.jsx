import { Link } from "react-router-dom";
import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";
import { blogData } from "../data/blogData";

export default function Blog() {
  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbGreenHover = "#5b891c";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  return (
    <div className="bg-white">
      <BannerInner
        title="Field Dispatches & Conservation News"
        subtitle="Verified updates from Cross River State’s rainforest patrols, indigenous tree nurseries, and rural agroforestry cooperatives."
        bgImage="/assets/images/portfolio/forest-restoration-canopy.jpg"
      />

      <section className="py-5" style={{ paddingTop: "4rem" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="row g-4 align-items-stretch">
            {blogData.map((post) => (
              <div key={post.id} className="col-12 col-md-6 d-flex">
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
                      src={post.image}
                      alt={post.title}
                      className="w-100 h-100 object-fit-cover"
                      style={{ transition: "transform 0.45s ease" }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    />
                  </div>
                  <div className="p-4 p-lg-5 d-flex flex-column flex-grow-1 justify-content-between">
                    <div>
                      <p className="mb-2 fw-semibold" style={{ color: gbGreen, fontSize: "0.86rem" }}>
                        {post.category} &bull; {post.date} &bull; {post.readTime}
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
                          to={`/blog/${post.id}`}
                          className="text-decoration-none"
                          style={{ color: gbEarth }}
                        >
                          {post.title}
                        </Link>
                      </h3>
                      <p className="mb-4" style={{ color: "#3a3a3a", fontSize: "0.96rem", lineHeight: 1.65 }}>
                        {post.summary}
                      </p>
                    </div>

                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 pt-3" style={{ borderTop: "1px solid rgba(16, 38, 14, 0.08)" }}>
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={post.authorImg}
                          alt={post.author}
                          className="rounded-circle object-fit-cover"
                          width="36"
                          height="36"
                        />
                        <div>
                          <strong className="d-block" style={{ color: "#10260e", fontSize: "0.86rem" }}>{post.author}</strong>
                          <small style={{ color: "#5c4a42", fontSize: "0.78rem" }}>{post.authorRole}</small>
                        </div>
                      </div>

                      <Link
                        to={`/blog/${post.id}`}
                        className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
                        style={{
                          backgroundColor: gbGreen,
                          border: "none",
                          borderRadius: "6rem",
                          padding: "0.65rem 1.4rem",
                          fontFamily: slabFont,
                          fontSize: "0.88rem",
                          transition: "background-color 0.25s ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
                      >
                        <span>Read story</span>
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
