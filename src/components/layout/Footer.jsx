import { useState } from "react";
import { Link } from "react-router-dom";
import { sendNewsletterSubscription } from "../../services/mailService";

export default function Footer() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setSubscribeError("");
    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      setSubscribeError("Please enter your first name, last name, and email address.");
      return;
    }

    setIsSubscribing(true);
    try {
      await sendNewsletterSubscription({ firstName, lastName, email });
      setSubscribed(true);
      setFirstName("");
      setLastName("");
      setEmail("");
    } catch (err) {
      setSubscribeError(
        err?.message || "Unable to complete subscription right now. Please try again."
      );
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <footer
      className="position-relative text-white overflow-hidden"
      style={{
        background: `linear-gradient(rgba(0, 0, 0, 0.42), rgba(0, 0, 0, 0.58)), url('/assets/images/backgrounds/forest-footer-bg.jpg') center/cover no-repeat`,
        paddingTop: "clamp(4.5rem, 7vw, 6.5rem)",
        paddingBottom: "2.5rem"
      }}
    >
      <div className="container position-relative" style={{ zIndex: 2 }}>
        
        {/* Top Section: JOIN OUR COMMUNITY! Newsletter */}
        <div className="text-center mb-5 pb-lg-3">
          <h2
            className="fw-bold text-white mb-2 text-uppercase"
            style={{
              fontSize: "clamp(1.75rem, 3.2vw, 2.6rem)",
              letterSpacing: "0.03em",
              fontFamily: "'Roboto', sans-serif"
            }}
          >
            JOIN OUR COMMUNITY!
          </h2>
          <p
            className="text-white text-opacity-90 mb-4 mx-auto"
            style={{
              fontSize: "clamp(0.95rem, 1.2vw, 1.08rem)",
              maxWidth: "600px",
              lineHeight: 1.55
            }}
          >
            Stay connected with us and get the latest updates from the field delivered to your inbox.
          </p>

          {subscribed ? (
            <div
              className="alert alert-success d-inline-block px-4 py-2 border-0 text-white fw-semibold"
              style={{ backgroundColor: "rgba(22, 101, 52, 0.88)", borderRadius: "2px" }}
            >
              Thank you for subscribing to PADIC-Africa dispatches!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="mx-auto" style={{ maxWidth: "680px" }}>
              {/* Row 1: First Name & Last Name */}
              <div className="row g-2 mb-2">
                <div className="col-12 col-sm-6">
                  <input
                    type="text"
                    required
                    placeholder="FIRST NAME"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="form-control text-uppercase placeholder-muted shadow-none"
                    style={{
                      height: "46px",
                      borderRadius: "1px",
                      backgroundColor: "#FFFFFF",
                      border: "none",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      letterSpacing: "0.04em",
                      color: "#1A1A1A",
                      paddingLeft: "16px"
                    }}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <input
                    type="text"
                    required
                    placeholder="LAST NAME"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="form-control text-uppercase placeholder-muted shadow-none"
                    style={{
                      height: "46px",
                      borderRadius: "1px",
                      backgroundColor: "#FFFFFF",
                      border: "none",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      letterSpacing: "0.04em",
                      color: "#1A1A1A",
                      paddingLeft: "16px"
                    }}
                  />
                </div>
              </div>

              {/* Row 2: Email & Subscribe Button */}
              <div className="row g-2">
                <div className="col-12 col-sm-6">
                  <input
                    type="email"
                    required
                    placeholder="ENTER YOUR EMAIL HERE"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-control text-uppercase placeholder-muted shadow-none"
                    style={{
                      height: "46px",
                      borderRadius: "1px",
                      backgroundColor: "#FFFFFF",
                      border: "none",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      letterSpacing: "0.04em",
                      color: "#1A1A1A",
                      paddingLeft: "16px"
                    }}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <button
                    type="submit"
                    disabled={isSubscribing}
                    className="btn w-100 fw-bold text-uppercase d-inline-flex align-items-center justify-content-center shadow-none transition-all"
                    style={{
                      height: "46px",
                      borderRadius: "1px",
                      backgroundColor: "#6CA121",
                      border: "none",
                      color: "#FFFFFF",
                      fontSize: "0.92rem",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      opacity: isSubscribing ? 0.8 : 1,
                    }}
                    onMouseEnter={(e) => {
                      if (!isSubscribing) {
                        e.currentTarget.style.backgroundColor = "#5b891c";
                        e.currentTarget.style.color = "#FFFFFF";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSubscribing) {
                        e.currentTarget.style.backgroundColor = "#6CA121";
                        e.currentTarget.style.color = "#FFFFFF";
                      }
                    }}
                  >
                    {isSubscribing ? "SUBSCRIBING..." : "SUBSCRIBE"}
                  </button>
                </div>
              </div>
              {subscribeError && (
                <div
                  className="mt-2 px-3 py-2 text-white fs-8 text-start"
                  style={{ backgroundColor: "rgba(185, 28, 28, 0.88)", borderRadius: "2px" }}
                  role="alert"
                >
                  {subscribeError}
                </div>
              )}
            </form>
          )}
        </div>

        {/* Thin Divider Line matching SMACON */}
        <div
          className="w-100 mb-5"
          style={{ height: "1px", backgroundColor: "rgba(255, 255, 255, 0.16)" }}
        ></div>

        {/* Bottom Section: 3 Columns (Socials & Tax Note, Nav Links, Donate Button & Back to Top) */}
        <div className="row g-4 align-items-start justify-content-between mb-4">
          
          {/* Column 1: Social Media Icons & Tax Note */}
          <div className="col-12 col-md-4">
            {/* Social Icons */}
            <div className="d-flex align-items-center gap-3 mb-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-white text-opacity-90 hover-white text-decoration-none d-flex align-items-center justify-content-center"
                style={{ width: "32px", height: "32px" }}
              >
                <iconify-icon icon="lucide:facebook" className="fs-5"></iconify-icon>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="text-white text-opacity-90 hover-white text-decoration-none d-flex align-items-center justify-content-center"
                style={{ width: "32px", height: "32px" }}
              >
                <iconify-icon icon="simple-icons:x" className="fs-6"></iconify-icon>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-white text-opacity-90 hover-white text-decoration-none d-flex align-items-center justify-content-center"
                style={{ width: "32px", height: "32px" }}
              >
                <iconify-icon icon="lucide:instagram" className="fs-5"></iconify-icon>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="text-white text-opacity-90 hover-white text-decoration-none d-flex align-items-center justify-content-center"
                style={{ width: "32px", height: "32px" }}
              >
                <iconify-icon icon="lucide:youtube" className="fs-5"></iconify-icon>
              </a>
            </div>

            {/* Tax Note */}
            <p className="text-white text-opacity-65 fs-8 lh-base mb-4" style={{ maxWidth: "270px" }}>
              We receive your tax-deductible gifts through verified institutional non-profit banking mandates and partner conservation trusts.
            </p>

            {/* Copyright */}
            <div className="text-white text-opacity-60 fs-8">
              &copy; {new Date().getFullYear()} PADIC-AFRICA
            </div>
          </div>

          {/* Column 2: Vertical Nav Links */}
          <div className="col-12 col-md-4 text-start text-md-center">
            <ul className="list-unstyled d-flex flex-column gap-3 mb-0" style={{ fontSize: "1.05rem", fontWeight: 700 }}>
              <li>
                <Link to="/contact" className="text-white text-decoration-none hover-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white text-decoration-none hover-white">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-white text-decoration-none hover-white">
                  Media
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-white text-decoration-none hover-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white text-decoration-none hover-white">
                  Annual Reports
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Brand Green Rectangular DONATE Button */}
          <div className="col-12 col-md-4 text-start text-md-end d-flex flex-column align-items-start align-items-md-end">
            <div className="w-100 mb-4" style={{ maxWidth: "240px" }}>
              <Link
                to="/donate"
                className="btn w-100 fw-bold text-white text-uppercase d-flex align-items-center justify-content-center shadow-none"
                style={{
                  backgroundColor: "#6CA121",
                  borderColor: "#6CA121",
                  borderRadius: "2px",
                  height: "44px",
                  fontSize: "0.95rem",
                  letterSpacing: "0.06em",
                  transition: "background-color 0.2s ease"
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
              >
                DONATE
              </Link>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}

