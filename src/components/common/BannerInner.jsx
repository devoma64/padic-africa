import { Link } from "react-router-dom";

export default function BannerInner({ title, breadcrumb, bgImage = "/assets/images/backgrounds/aboutus-banner.jpg" }) {
  return (
    <section
      className="banner-section banner-inner-section position-relative overflow-hidden d-flex align-items-end"
      style={{
        minHeight: "40vh",
        background: `linear-gradient(rgba(7, 32, 17, 0.88), rgba(7, 32, 17, 0.88)), url('${bgImage}') center/cover no-repeat`
      }}
    >
      <div className="container position-relative z-1 pb-5 pt-5">
        <div className="d-flex flex-column gap-2">
          {breadcrumb && (
            <span
              className="text-uppercase fw-bold fs-8 tracking-wider mb-1"
              style={{ color: "#EB6100" }}
            >
              {breadcrumb}
            </span>
          )}
          <h1
            className="fw-bold text-white mb-0"
            style={{
              fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
              letterSpacing: "-0.02em"
            }}
          >
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
