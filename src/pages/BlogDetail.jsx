import { useParams, Link } from "react-router-dom";
import BannerInner from "../components/common/BannerInner";
import EditorialCallout from "../components/common/EditorialCallout";
import { blogData } from "../data/blogData";

export default function BlogDetail() {
  const { id } = useParams();
  const post = blogData.find((p) => p.id === id) || blogData[0];

  const slabFont = "'Roboto', sans-serif";
  const gbGreen = "#6ca121";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  return (
    <div className="bg-white">
      <BannerInner
        title={post.title}
        subtitle={`${post.category} • ${post.date} • ${post.readTime}`}
        bgImage={post.image}
      />

      <section className="py-5" style={{ paddingTop: "3.5rem" }}>
        <div className="container" style={{ maxWidth: "860px" }}>
          <div className="mb-4">
            <Link
              to="/blog"
              className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
              style={{
                backgroundColor: "#6CA121",
                border: "none",
                borderRadius: "6rem",
                padding: "0.6rem 1.4rem",
                fontFamily: slabFont,
                fontSize: "0.9rem",
                transition: "background-color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
            >
              <iconify-icon icon="lucide:arrow-left" className="fs-6"></iconify-icon>
              <span>Back to All News</span>
            </Link>
          </div>

          <div className="d-flex align-items-center gap-3 mb-4">
            <img
              src={post.authorImg}
              alt={post.author}
              className="rounded-circle object-fit-cover"
              width="48"
              height="48"
            />
            <div>
              <strong className="d-block" style={{ color: "#10260e", fontFamily: slabFont }}>
                {post.author}
              </strong>
              <small style={{ color: "#5c4a42" }}>
                {post.authorRole} &bull; {post.date} &bull; {post.readTime}
              </small>
            </div>
          </div>

          <div className="overflow-hidden shadow-sm mb-5" style={{ borderRadius: "4px", aspectRatio: "4 / 3" }}>
            <img src={post.image} alt={post.title} className="w-100 h-100 object-fit-cover" />
          </div>

          <div style={{ color: "#333333", fontSize: "1.06rem", lineHeight: 1.8 }}>
            <p
              className="mb-4 p-4"
              style={{
                backgroundColor: gbSage,
                borderRadius: "6px",
                borderLeft: `4px solid ${gbGreen}`,
                fontFamily: slabFont,
                color: "#2c2c2c",
                fontSize: "1.12rem",
              }}
            >
              {post.summary}
            </p>
            {post.content.map((paragraph, idx) => (
              <p key={idx} className="mb-4">
                {paragraph}
              </p>
            ))}
          </div>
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
