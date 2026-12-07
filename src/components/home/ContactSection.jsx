import { useState } from "react";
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

  return (
    <section
      className="get-in-touch py-5"
      style={{ backgroundColor: "#ffffff", paddingTop: "4rem", paddingBottom: "4.5rem" }}
      id="contact-form"
    >
      <div className="container" style={{ maxWidth: "1140px" }}>
        <div className="text-center mb-5">
          <h2
            className="fw-bold mb-2"
            style={{
              fontFamily: "'Roboto', sans-serif",
              color: "#000000",
              fontSize: "clamp(1.85rem, 3.2vw, 2.55rem)",
            }}
          >
            Partner With PADIC-Africa
          </h2>
          <p
            className="fs-6 mb-0"
            style={{
              color: "#4a4a4a",
              maxWidth: "700px",
              margin: "0 auto",
              lineHeight: 1.65,
            }}
          >
            Whether you are a funding institution, environmental researcher, volunteer, or
            community advocate, send us a message and our secretariat will respond promptly.
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          {/* Left Column: Direct Secretariat Contact Details */}
          <div className="col-lg-4 d-flex flex-column gap-4">
            <div
              className="p-4 h-100 d-flex flex-column justify-content-between"
              style={{
                backgroundColor: "#eef3ec",
                borderRadius: "6px",
                boxShadow: "0 10px 28px rgba(16, 38, 14, 0.05)",
              }}
            >
              <div>
                <h3
                  className="fw-bold mb-3"
                  style={{
                    fontFamily: "'Roboto', sans-serif",
                    color: "#000000",
                    fontSize: "1.3rem",
                  }}
                >
                  Direct Contact
                </h3>
                <p
                  className="mb-4"
                  style={{ color: "#3a3a3a", fontSize: "0.94rem", lineHeight: 1.6 }}
                >
                  All inquiries submitted through this form are delivered directly to our
                  coordination desk.
                </p>

                <div className="d-flex flex-column gap-4">
                  <div className="d-flex align-items-start gap-3">
                    <span
                      className="d-inline-flex align-items-center justify-content-center flex-shrink-0 text-white"
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "4px",
                        backgroundColor: "#6CA121",
                      }}
                    >
                      <iconify-icon icon="lucide:mail" className="fs-5"></iconify-icon>
                    </span>
                    <div>
                      <div className="fw-bold" style={{ color: "#000000", fontSize: "0.95rem" }}>
                        Official Email
                      </div>
                      <a
                        href={`mailto:${RECIPIENT_EMAIL}`}
                        className="text-decoration-none fw-medium"
                        style={{ color: "#3a3a3a", fontSize: "0.92rem", wordBreak: "break-word" }}
                      >
                        {RECIPIENT_EMAIL}
                      </a>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <span
                      className="d-inline-flex align-items-center justify-content-center flex-shrink-0 text-white"
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "4px",
                        backgroundColor: "#6CA121",
                      }}
                    >
                      <iconify-icon icon="lucide:map-pin" className="fs-5"></iconify-icon>
                    </span>
                    <div>
                      <div className="fw-bold" style={{ color: "#000000", fontSize: "0.95rem" }}>
                        Calabar Secretariat
                      </div>
                      <div style={{ color: "#3a3a3a", fontSize: "0.92rem", lineHeight: 1.5 }}>
                        Cross River State, Nigeria
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <span
                      className="d-inline-flex align-items-center justify-content-center flex-shrink-0 text-white"
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "4px",
                        backgroundColor: "#6CA121",
                      }}
                    >
                      <iconify-icon icon="lucide:trees" className="fs-5"></iconify-icon>
                    </span>
                    <div>
                      <div className="fw-bold" style={{ color: "#000000", fontSize: "0.95rem" }}>
                        Field Coordination Base
                      </div>
                      <div style={{ color: "#3a3a3a", fontSize: "0.92rem", lineHeight: 1.5 }}>
                        Obubra LGA &amp; Cross River National Park Buffer Communities
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <span
                      className="d-inline-flex align-items-center justify-content-center flex-shrink-0 text-white"
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "4px",
                        backgroundColor: "#6CA121",
                      }}
                    >
                      <iconify-icon icon="lucide:clock" className="fs-5"></iconify-icon>
                    </span>
                    <div>
                      <div className="fw-bold" style={{ color: "#000000", fontSize: "0.95rem" }}>
                        Response Window
                      </div>
                      <div style={{ color: "#3a3a3a", fontSize: "0.92rem", lineHeight: 1.5 }}>
                        Monday – Friday, 8:00 AM – 5:00 PM WAT
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="pt-4 mt-4"
                style={{ borderTop: "1px solid rgba(16, 38, 14, 0.1)" }}
              >
                <div style={{ color: "#4a4a4a", fontSize: "0.86rem", lineHeight: 1.55 }}>
                  Registered Non-Profit: <strong>CAC/IT/NO 18919</strong> &bull; SCUML Certified
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive EmailJS Contact Form */}
          <div className="col-lg-8">
            <div
              className="p-4 p-lg-5 h-100"
              style={{
                backgroundColor: "#eef3ec",
                borderRadius: "6px",
                boxShadow: "0 10px 28px rgba(16, 38, 14, 0.05)",
              }}
            >
              {submitted ? (
                <div className="bg-white p-4 p-md-5 text-center my-2" style={{ borderRadius: "6px" }}>
                  <div
                    className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 text-white"
                    style={{ width: "60px", height: "60px", backgroundColor: "#6CA121" }}
                  >
                    <iconify-icon icon="lucide:check" className="fs-2"></iconify-icon>
                  </div>
                  <h4
                    className="fw-bold mb-2"
                    style={{ fontFamily: "'Roboto', sans-serif", color: "#000000" }}
                  >
                    Message Sent Successfully
                  </h4>
                  <p className="mb-3" style={{ color: "#3a3a3a", maxWidth: "520px", margin: "0 auto" }}>
                    Thank you{lastSubmitted?.name ? `, ${lastSubmitted.name}` : ""}. Your inquiry
                    has been delivered to <strong>{RECIPIENT_EMAIL}</strong>. Our secretariat will
                    reply to{" "}
                    <strong>{lastSubmitted?.email || "your email address"}</strong> promptly.
                  </p>
                  {lastSubmitted?.inquiryType && (
                    <div className="mb-4" style={{ color: "#555555", fontSize: "0.9rem" }}>
                      Subject: <strong>{lastSubmitted.inquiryType}</strong>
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
                      padding: "0.75rem 1.8rem",
                      fontFamily: "'Roboto', sans-serif",
                      fontSize: "0.95rem",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
                  >
                    <span>Send Another Message</span>
                    <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="d-flex flex-column gap-4" noValidate>
                  {/* Hidden anti-spam honeypot field */}
                  <div style={{ position: "absolute", left: "-9999px", opacity: 0 }} aria-hidden="true">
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

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="contact-name" className="form-label fw-bold fs-7" style={{ color: "#000000" }}>
                        Full Name <span className="text-danger">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        disabled={isSending}
                        className="form-control form-control-lg"
                        style={{ borderRadius: "4px", backgroundColor: "#ffffff" }}
                        placeholder="e.g. Marvelous Won"
                        value={formData.name}
                        onChange={handleChange("name")}
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="contact-email" className="form-label fw-bold fs-7" style={{ color: "#000000" }}>
                        Email Address <span className="text-danger">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        disabled={isSending}
                        className="form-control form-control-lg"
                        style={{ borderRadius: "4px", backgroundColor: "#ffffff" }}
                        placeholder="you@organization.org"
                        value={formData.email}
                        onChange={handleChange("email")}
                      />
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="contact-org" className="form-label fw-bold fs-7" style={{ color: "#000000" }}>
                        Organization / Community (Optional)
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        disabled={isSending}
                        className="form-control form-control-lg"
                        style={{ borderRadius: "4px", backgroundColor: "#ffffff" }}
                        placeholder="Organization or institution"
                        value={formData.organization}
                        onChange={handleChange("organization")}
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="contact-phone" className="form-label fw-bold fs-7" style={{ color: "#000000" }}>
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        disabled={isSending}
                        className="form-control form-control-lg"
                        style={{ borderRadius: "4px", backgroundColor: "#ffffff" }}
                        placeholder="+234 ..."
                        value={formData.phone}
                        onChange={handleChange("phone")}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="form-label fw-bold fs-7" style={{ color: "#000000" }}>
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      disabled={isSending}
                      className="form-select form-select-lg"
                      style={{ borderRadius: "4px", backgroundColor: "#ffffff" }}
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

                  <div>
                    <label htmlFor="contact-message" className="form-label fw-bold fs-7" style={{ color: "#000000" }}>
                      Message <span className="text-danger">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      disabled={isSending}
                      rows="5"
                      className="form-control form-control-lg"
                      style={{ borderRadius: "4px", backgroundColor: "#ffffff" }}
                      placeholder="Please describe your organization, program interest, or questions..."
                      value={formData.message}
                      onChange={handleChange("message")}
                    ></textarea>
                  </div>

                  {errorMessage && (
                    <div
                      className="alert alert-danger d-flex flex-column gap-2 mb-0"
                      role="alert"
                      style={{ borderRadius: "4px", fontSize: "0.92rem" }}
                    >
                      <div className="d-flex align-items-start gap-2">
                        <iconify-icon icon="lucide:alert-circle" className="fs-5 flex-shrink-0 mt-1"></iconify-icon>
                        <span>{errorMessage}</span>
                      </div>
                      <div>
                        <a
                          href={buildMailtoFallback(formData)}
                          className="fw-semibold text-decoration-underline"
                          style={{ color: "#842029" }}
                        >
                          Or click here to send directly to {RECIPIENT_EMAIL} via your email app
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="pt-1 d-flex flex-wrap align-items-center justify-content-between gap-3">
                    <button
                      type="submit"
                      disabled={isSending}
                      className="btn fw-semibold text-white d-inline-flex align-items-center gap-2"
                      style={{
                        backgroundColor: "#6CA121",
                        border: "none",
                        borderRadius: "6rem",
                        padding: "0.85rem 2.2rem",
                        fontFamily: "'Roboto', sans-serif",
                        fontSize: "1rem",
                        opacity: isSending ? 0.8 : 1,
                        transition: "background-color 0.2s ease",
                      }}
                      onMouseEnter={(e) => {
                        if (!isSending) e.currentTarget.style.backgroundColor = "#5b891c";
                      }}
                      onMouseLeave={(e) => {
                        if (!isSending) e.currentTarget.style.backgroundColor = "#6CA121";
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

                    <span style={{ color: "#555555", fontSize: "0.85rem" }}>
                      Delivered directly to <strong>{RECIPIENT_EMAIL}</strong>
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
