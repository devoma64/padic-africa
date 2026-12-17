import { useParams, Link } from "react-router-dom";
import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";
import { blogData } from "../data/blogData";

export default function BlogDetail() {
  const { id } = useParams();
  const post = blogData.find((p) => p.id === id) || blogData[0];
  const relatedPosts = blogData.filter((p) => p.id !== post.id).slice(0, 3);

  const fontStack = "'Roboto', sans-serif";
  const gbGreen = "#6CA121";
  const gbGreenHover = "#5b891c";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const blocks =
    post.blocks && post.blocks.length > 0
      ? post.blocks
      : (post.content || []).map((text) => ({ type: "paragraph", text }));

  return (
    <div className="bg-white">
      <BannerInner title={post.title} />

      <section className="py-5" style={{ paddingTop: "3.5rem" }}>
        <div className="container" style={{ maxWidth: "880px" }}>
          {/* Back Button */}
          <div className="mb-4">
            <Link
              to="/blog"
              className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
              style={{
                backgroundColor: gbGreen,
                border: "none",
                borderRadius: "6rem",
                padding: "0.6rem 1.4rem",
                fontFamily: fontStack,
                fontSize: "0.9rem",
                transition: "background-color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
            >
              <iconify-icon icon="lucide:arrow-left" className="fs-6"></iconify-icon>
              <span>Back to All News</span>
            </Link>
          </div>

          {/* Article Meta Bar */}
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-3" style={{ borderBottom: "1px solid #e7eee5" }}>
            <div className="d-flex align-items-center gap-3">
              <span
                className="rounded-circle d-inline-flex align-items-center justify-content-center bg-white flex-shrink-0"
                style={{
                  width: "46px",
                  height: "46px",
                  border: "1px solid rgba(108, 161, 33, 0.35)",
                  padding: "6px",
                }}
              >
                <img
                  src="/assets/images/logos/padic-icon-192.png"
                  alt="PADIC-Africa"
                  className="w-100 h-100 object-fit-contain"
                />
              </span>
              <div>
                <strong className="d-block" style={{ color: gbEarth, fontFamily: fontStack }}>
                  {post.author}
                </strong>
                <small style={{ color: "#5c685e" }}>
                  {post.authorRole} &bull; {post.date} &bull; {post.readTime}
                </small>
              </div>
            </div>

            <span
              className="fw-semibold px-3 py-1"
              style={{
                backgroundColor: gbSage,
                color: gbGreen,
                borderRadius: "6rem",
                fontSize: "0.84rem",
              }}
            >
              {post.category}
            </span>
          </div>

          {/* Lead Photograph */}
          <div
            className="overflow-hidden shadow-sm mb-5"
            style={{ borderRadius: "6px", aspectRatio: "16 / 10", backgroundColor: "#eef3ec" }}
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-100 h-100 object-fit-cover"
            />
          </div>

          {/* Optional Official Report PDF Download Box */}
          {post.downloadUrl && (
            <div
              className="p-4 mb-5 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3"
              style={{
                backgroundColor: gbSage,
                borderRadius: "6px",
                borderLeft: `4px solid ${gbGreen}`,
              }}
            >
              <div>
                <strong className="d-block mb-1" style={{ color: gbEarth, fontSize: "1.05rem" }}>
                  Official Project Document Available
                </strong>
                <span style={{ color: "#3a3a3a", fontSize: "0.92rem" }}>
                  Download the full FAO / Sida Final Narrative Report PDF directly.
                </span>
              </div>
              <a
                href={post.downloadUrl}
                target="_blank"
                rel="noreferrer"
                download
                className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none flex-shrink-0"
                style={{
                  backgroundColor: gbGreen,
                  border: "none",
                  borderRadius: "6rem",
                  padding: "0.75rem 1.6rem",
                  fontSize: "0.92rem",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
              >
                <iconify-icon icon="lucide:download" className="fs-6"></iconify-icon>
                <span>{post.downloadLabel || "Download PDF Report"}</span>
              </a>
            </div>
          )}

          {/* Structured Article Content */}
          <div style={{ color: "#2c2c2c", fontSize: "1.05rem", lineHeight: 1.82 }}>
            {blocks.map((block, idx) => {
              if (block.type === "heading") {
                return (
                  <h3
                    key={idx}
                    className="fw-bold mt-4 mb-3"
                    style={{
                      fontFamily: fontStack,
                      color: gbEarth,
                      fontSize: "1.35rem",
                      lineHeight: 1.35,
                    }}
                  >
                    {block.text}
                  </h3>
                );
              }
              if (block.type === "list") {
                return (
                  <ul key={idx} className="mb-4 ps-4" style={{ lineHeight: 1.8 }}>
                    {(block.items || []).map((item, iIdx) => (
                      <li key={iIdx} className="mb-2">
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="mb-4">
                  {block.text}
                </p>
              );
            })}
          </div>

          {/* Field Photo Gallery (Additional Photos from the Original Article) */}
          {post.gallery && post.gallery.length > 0 && (
            <div className="mt-5 pt-4" style={{ borderTop: "1px solid #e7eee5" }}>
              <h3
                className="fw-bold mb-4"
                style={{
                  fontFamily: fontStack,
                  color: gbEarth,
                  fontSize: "1.45rem",
                }}
              >
                Field Photos From This Dispatch
              </h3>
              <div className="row g-3">
                {post.gallery.map((imgUrl, gIdx) => (
                  <div
                    key={imgUrl}
                    className={post.gallery.length === 1 ? "col-12" : "col-12 col-sm-6"}
                  >
                    <div
                      className="overflow-hidden shadow-sm"
                      style={{
                        borderRadius: "6px",
                        aspectRatio: "4 / 3",
                        backgroundColor: "#eef3ec",
                      }}
                    >
                      <img
                        src={imgUrl}
                        alt={`${post.title} — Field photo ${gIdx + 2}`}
                        loading="lazy"
                        className="w-100 h-100 object-fit-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* More Field Dispatches */}
          {relatedPosts.length > 0 && (
            <div className="mt-5 pt-5" style={{ borderTop: "1px solid #e7eee5" }}>
              <h3
                className="fw-bold mb-4"
                style={{
                  fontFamily: fontStack,
                  color: gbEarth,
                  fontSize: "1.45rem",
                }}
              >
                More Conservation News
              </h3>
              <div className="row g-4">
                {relatedPosts.map((rel) => (
                  <div key={rel.id} className="col-12 col-md-4 d-flex">
                    <Link
                      to={`/blog/${rel.id}`}
                      className="text-decoration-none w-100 d-flex flex-column overflow-hidden"
                      style={{
                        backgroundColor: gbSage,
                        borderRadius: "6px",
                      }}
                    >
                      <div style={{ aspectRatio: "16 / 10", overflow: "hidden" }}>
                        <img
                          src={rel.image}
                          alt={rel.title}
                          loading="lazy"
                          className="w-100 h-100 object-fit-cover"
                        />
                      </div>
                      <div className="p-3 d-flex flex-column flex-grow-1 justify-content-between">
                        <div className="fw-semibold mb-1" style={{ color: gbGreen, fontSize: "0.78rem" }}>
                          {rel.date}
                        </div>
                        <div
                          className="fw-bold"
                          style={{
                            color: gbEarth,
                            fontSize: "0.95rem",
                            lineHeight: 1.35,
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {rel.title}
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <EditorialCallout
        title="Turn Field Stories Into Lasting Protection"
        beforeHighlight="Support the indigenous communities featured in our field dispatches as they "
        highlightText="protect West Africa’s rarest primates and ancient rainforests"
        afterHighlight="."
        primaryLabel="Donate Now"
        primaryTo="/donate"
        secondaryLabel="Explore More Dispatches"
        secondaryTo="/blog"
      />
    </div>
  );
}
