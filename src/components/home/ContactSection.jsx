import { useState } from "react";
import { Link } from "react-router-dom";
import {
  RECIPIENT_EMAIL,
  sendContactEmail,
  buildMailtoFallback,
} from "../../services/mailService";

const initialFormState = {
  name: "",
  email: "",
  organization: "",
  phone: "",
  inquiryType: "Conservation Partnership & Grant Support",
  message: "",
  website: "", // Honeypot anti-spam field
};

export default function ContactSection() {
  const [formData, setFormData] = useState(initialFormState);
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [lastSubmitted, setLastSubmitted] = useState(null);

  const labelStyle = {
    display: "block",
    fontFamily: "'Roboto', sans-serif",
    fontSize: "0.86rem",
    fontWeight: 600,
    color: "#1a1a1a",
    marginBottom: "6px",
    letterSpacing: "0.005em",
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    // Silently ignore bot submissions that fill the hidden honeypot field
    if (formData.website.trim() !== "") {
      setSubmitted(true);
      return;
    }

    setIsSending(true);
    try {
      await sendContactEmail({
        name: formData.name,
        email: formData.email,
        organization: formData.organization,
        phone: formData.phone,
        inquiryType: formData.inquiryType,
        message: formData.message,
      });

      setLastSubmitted({
        name: formData.name.trim(),
        email: formData.email.trim(),
        inquiryType: formData.inquiryType,
      });
      setSubmitted(true);
      setFormData(initialFormState);
    } catch (err) {
      setErrorMessage(
        err?.message || "We could not send your message right now. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMessage("");
    setLastSubmitted(null);
  };

  const contactItems = [
    {
      icon: "lucide:mail",
      label: "Official Email",
      value: RECIPIENT_EMAIL,
      href: `mailto:${RECIPIENT_EMAIL}`,
    },
    {
      icon: "lucide:map-pin",
      label: "Calabar Secretariat",
      value: "Cross River State, Nigeria",
    },
    {
      icon: "lucide:trees",
      label: "Field Coordination Base",
      value: "Obubra LGA & Cross River National Park Buffer Communities",
    },
    {
      icon: "lucide:clock",
      label: "Response Window",
      value: "Monday – Friday, 8:00 AM – 5:00 PM WAT",
    },
  ];

  return (
    <section
      className="get-in-touch"
      style={{
        backgroundColor: "#f7faf6",
        paddingTop: "clamp(3.5rem, 6vw, 5.25rem)",
        paddingBottom: "clamp(4rem, 7vw, 6rem)",
      }}
      id="contact-form"
    >
      <div className="container" style={{ maxWidth: "1120px" }}>
        {/* Clean Centered Editorial Section Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "700px" }}>
          <h2
            className="fw-bold mb-3"
            style={{
              fontFamily: "'Roboto', sans-serif",
              color: "#000000",
              fontSize: "clamp(2rem, 3.6vw, 2.85rem)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            Partner With PADIC-Africa
          </h2>
          <p
            className="mb-0"
            style={{
              color: "#4a554c",
              fontSize: "1.02rem",
              lineHeight: 1.65,
            }}
          >
            Whether you are a funding institution, environmental researcher, volunteer, or
            community advocate, reach out to our secretariat and we will respond promptly.
          </p>
        </div>

        {/* Unified Two-Column Architectural Split Card */}
        <div
          className="row g-0 overflow-hidden bg-white"
          style={{
            borderRadius: "8px",
            border: "1px solid #e2ebe0",
            boxShadow: "0 22px 54px rgba(16, 38, 14, 0.08)",
          }}
        >
          {/* Left Column: Deep Rainforest Contact Details Panel */}
          <div
            className="col-lg-5 position-relative text-white d-flex flex-column justify-content-between"
            style={{
              background:
                "linear-gradient(160deg, rgba(16, 38, 14, 0.96) 0%, rgba(11, 29, 10, 0.94) 100%), url('/assets/images/backgrounds/forest-footer-bg.jpg') center/cover no-repeat",
              padding: "clamp(2rem, 4vw, 3.25rem)",
            }}
          >
            <div>
              <div
                style={{
                  width: "44px",
                  height: "4px",
                  backgroundColor: "#6CA121",
                  borderRadius: "2px",
                  marginBottom: "1.25rem",
                }}
              ></div>

              <h3
                className="fw-bold text-white mb-2"
                style={{
                  fontFamily: "'Roboto', sans-serif",
                  fontSize: "clamp(1.45rem, 2.2vw, 1.8rem)",
                  lineHeight: 1.25,
                }}
              >
                Direct Secretariat Desk
              </h3>
              <p
                className="mb-4"
                style={{
                  color: "rgba(255, 255, 255, 0.78)",
                  fontSize: "0.94rem",
                  lineHeight: 1.65,
                }}
              >
                Connect directly with our conservation leadership in Calabar or our frontline field
                coordination stations across Cross River State.
              </p>

              {/* Contact Channel Rows */}
              <div className="d-flex flex-column gap-4 pt-2">
                {contactItems.map((item) => (
                  <div key={item.label} className="d-flex align-items-start gap-3">
                    <span
                      className="d-inline-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "6px",
                        backgroundColor: "rgba(108, 161, 33, 0.22)",
                        border: "1px solid rgba(108, 161, 33, 0.45)",
                        color: "#b8ec70",
                      }}
                    >
                      <iconify-icon icon={item.icon} className="fs-5"></iconify-icon>
                    </span>
                    <div>
                      <div
                        style={{
                          color: "rgba(255, 255, 255, 0.65)",
                          fontSize: "0.78rem",
                          fontWeight: 600,
                          letterSpacing: "0.03em",
                          marginBottom: "2px",
                        }}
                      >
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-white text-decoration-none fw-semibold"
                          style={{
                            fontSize: "0.95rem",
                            wordBreak: "break-word",
                          }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div
                          className="text-white fw-medium"
                          style={{ fontSize: "0.93rem", lineHeight: 1.5 }}
                        >
                          {item.value}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Registration & Support Strip */}
            <div
              className="mt-5 pt-4"
              style={{ borderTop: "1px solid rgba(255, 255, 255, 0.14)" }}
            >
              <div
                className="mb-2"
                style={{ color: "rgba(255, 255, 255, 0.72)", fontSize: "0.84rem" }}
              >
                Registered Non-Profit: <strong className="text-white">CAC/IT/NO 18919</strong> &bull;
                SCUML Certified
              </div>
              <Link
                to="/donate"
                className="d-inline-flex align-items-center gap-2 text-decoration-none fw-semibold"
                style={{ color: "#b8ec70", fontSize: "0.9rem" }}
              >
                <span>Support Frontline Rainforest Protection</span>
                <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
              </Link>
            </div>
          </div>

          {/* Right Column: Clean White Form Surface */}
          <div
            className="col-lg-7 bg-white d-flex flex-column justify-content-center"
            style={{ padding: "clamp(2rem, 4vw, 3.25rem)" }}
          >
            {submitted ? (
              <div className="text-center py-4 px-2">
                <div
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 text-white"
                  style={{ width: "64px", height: "64px", backgroundColor: "#6CA121" }}
                >
                  <iconify-icon icon="lucide:check" className="fs-2"></iconify-icon>
                </div>
                <h3
                  className="fw-bold mb-2"
                  style={{
                    fontFamily: "'Roboto', sans-serif",
                    color: "#000000",
                    fontSize: "1.6rem",
                  }}
                >
                  Message Sent Successfully
                </h3>
                <p
                  className="mb-3 mx-auto"
                  style={{ color: "#4a554c", maxWidth: "480px", fontSize: "0.96rem", lineHeight: 1.6 }}
                >
                  Thank you{lastSubmitted?.name ? `, ${lastSubmitted.name}` : ""}. Your inquiry has
                  been delivered to <strong>{RECIPIENT_EMAIL}</strong>. Our secretariat will reply
                  to <strong>{lastSubmitted?.email || "your email address"}</strong> promptly.
                </p>
                {lastSubmitted?.inquiryType && (
                  <div className="mb-4" style={{ color: "#5c685e", fontSize: "0.88rem" }}>
                    Topic: <strong>{lastSubmitted.inquiryType}</strong>
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn fw-semibold text-white d-inline-flex align-items-center gap-2"
                  style={{
                    backgroundColor: "#6CA121",
                    border: "none",
                    borderRadius: "6rem",
                    padding: "0.8rem 2rem",
                    fontFamily: "'Roboto', sans-serif",
                    fontSize: "0.95rem",
                    transition: "background-color 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
                >
                  <span>Send Another Message</span>
                  <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                </button>
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <h3
                    className="fw-bold mb-1"
                    style={{
                      fontFamily: "'Roboto', sans-serif",
                      color: "#000000",
                      fontSize: "1.45rem",
                    }}
                  >
                    Send a Message
                  </h3>
                  <p className="mb-0" style={{ color: "#5c685e", fontSize: "0.92rem" }}>
                    Fill in your details below and we will get back to you within one business day.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="d-flex flex-column gap-3" noValidate>
                  {/* Hidden anti-spam honeypot field */}
                  <div
                    style={{ position: "absolute", left: "-9999px", opacity: 0 }}
                    aria-hidden="true"
                  >
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={handleChange("website")}
                    />
                  </div>

                  {/* Row 1: Name & Email */}
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <label htmlFor="contact-name" style={labelStyle}>
                        Full Name <span style={{ color: "#dc2626" }}>*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        disabled={isSending}
                        className="form-control padic-contact-input"
                        placeholder="e.g. Marvelous Won"
                        value={formData.name}
                        onChange={handleChange("name")}
                      />
                    </div>
                    <div className="col-sm-6">
                      <label htmlFor="contact-email" style={labelStyle}>
                        Email Address <span style={{ color: "#dc2626" }}>*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        disabled={isSending}
                        className="form-control padic-contact-input"
                        placeholder="you@organization.org"
                        value={formData.email}
                        onChange={handleChange("email")}
                      />
                    </div>
                  </div>

                  {/* Row 2: Organization & Phone */}
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <label htmlFor="contact-org" style={labelStyle}>
                        Organization{" "}
                        <span style={{ color: "#7a867c", fontWeight: 400 }}>(optional)</span>
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        disabled={isSending}
                        className="form-control padic-contact-input"
                        placeholder="Institution or community"
                        value={formData.organization}
                        onChange={handleChange("organization")}
                      />
                    </div>
                    <div className="col-sm-6">
                      <label htmlFor="contact-phone" style={labelStyle}>
                        Phone / WhatsApp{" "}
                        <span style={{ color: "#7a867c", fontWeight: 400 }}>(optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        disabled={isSending}
                        className="form-control padic-contact-input"
                        placeholder="+234 ..."
                        value={formData.phone}
                        onChange={handleChange("phone")}
                      />
                    </div>
                  </div>

                  {/* Row 3: Topic */}
                  <div>
                    <label htmlFor="contact-subject" style={labelStyle}>
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-subject"
                      disabled={isSending}
                      className="form-select padic-contact-input"
                      value={formData.inquiryType}
                      onChange={handleChange("inquiryType")}
                    >
                      <option value="Conservation Partnership & Grant Support">
                        Conservation Partnership &amp; Grant Support
                      </option>
                      <option value="Eco-Guard Network Support">Eco-Guard Network Support</option>
                      <option value="Agroforestry & Cassava Processing Expansion">
                        Agroforestry &amp; Cassava Processing Expansion
                      </option>
                      <option value="Academic Research & Field Volunteering">
                        Academic Research &amp; Field Volunteering
                      </option>
                      <option value="Media & Press Inquiry">Media &amp; Press Inquiry</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  {/* Row 4: Message */}
                  <div>
                    <label htmlFor="contact-message" style={labelStyle}>
                      Message <span style={{ color: "#dc2626" }}>*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      disabled={isSending}
                      rows="5"
                      className="form-control padic-contact-input"
                      placeholder="Tell us about your organization, project, or how you would like to partner..."
                      value={formData.message}
                      onChange={handleChange("message")}
                    ></textarea>
                  </div>

                  {/* Error Banner with 1-Click Email Fallback */}
                  {errorMessage && (
                    <div
                      className="alert alert-danger d-flex flex-column gap-1 mb-0 py-2 px-3"
                      role="alert"
                      style={{ borderRadius: "6px", fontSize: "0.88rem" }}
                    >
                      <div className="d-flex align-items-start gap-2">
                        <iconify-icon
                          icon="lucide:alert-circle"
                          className="fs-6 flex-shrink-0 mt-1"
                        ></iconify-icon>
                        <span>{errorMessage}</span>
                      </div>
                      <a
                        href={buildMailtoFallback(formData)}
                        className="fw-semibold text-decoration-underline ms-4"
                        style={{ color: "#842029" }}
                      >
                        Send directly to {RECIPIENT_EMAIL} via your email app
                      </a>
                    </div>
                  )}

                  {/* Submit Row */}
                  <div className="pt-2 d-flex flex-wrap align-items-center justify-content-between gap-3">
                    <button
                      type="submit"
                      disabled={isSending}
                      className="btn fw-semibold text-white d-inline-flex align-items-center gap-2"
                      style={{
                        backgroundColor: "#6CA121",
                        border: "none",
                        borderRadius: "6rem",
                        padding: "0.85rem 2.25rem",
                        fontFamily: "'Roboto', sans-serif",
                        fontSize: "0.96rem",
                        opacity: isSending ? 0.8 : 1,
                        transition: "background-color 0.2s ease, transform 0.15s ease",
                      }}
                      onMouseEnter={(e) => {
                        if (!isSending) {
                          e.currentTarget.style.backgroundColor = "#5b891c";
                          e.currentTarget.style.transform = "translateY(-1px)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isSending) {
                          e.currentTarget.style.backgroundColor = "#6CA121";
                          e.currentTarget.style.transform = "translateY(0)";
                        }
                      }}
                    >
                      {isSending ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm"
                            role="status"
                            aria-hidden="true"
                          ></span>
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                        </>
                      )}
                    </button>

                    <span
                      className="d-inline-flex align-items-center gap-1"
                      style={{ color: "#647066", fontSize: "0.84rem" }}
                    >
                      <iconify-icon
                        icon="lucide:shield-check"
                        style={{ color: "#6CA121", fontSize: "1rem" }}
                      ></iconify-icon>
                      <span>Direct to {RECIPIENT_EMAIL}</span>
                    </span>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
