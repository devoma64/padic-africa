import { useState } from "react";
import BannerInner from "../components/common/BannerInner";
import { Link } from "react-router-dom";

export default function Donate() {
  const [amount, setAmount] = useState(25000);
  const [customAmount, setCustomAmount] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [cause, setCause] = useState("forest-management");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const presetAmounts = [
    { value: 10000, label: "₦10,000", desc: "Seedling supplies" },
    { value: 25000, label: "₦25,000", desc: "Eco-Guard uniform & kit" },
    { value: 50000, label: "₦50,000", desc: "1 Month patrol rations & GPS" },
    { value: 150000, label: "₦150,000", desc: "Full patrol unit support" },
    { value: 500000, label: "₦500,000", desc: "Community nursery block" }
  ];

  const effectiveAmount = customAmount ? parseFloat(customAmount) : amount;

  const handlePaystackPayment = (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email || !email.includes("@")) {
      setErrorMessage("Please enter a valid donor email address.");
      return;
    }

    if (!effectiveAmount || effectiveAmount < 500) {
      setErrorMessage("Minimum donation amount is ₦500.");
      return;
    }

    if (!window.PaystackPop) {
      setErrorMessage(
        "Paystack gateway is currently loading or unreachable. Please check your internet connection or use direct bank transfer below."
      );
      return;
    }

    setIsProcessing(true);

    // Paystack public key: Uses VITE_PAYSTACK_PUBLIC_KEY from env, or standard test key fallback
    const paystackPublicKey =
      import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || "pk_test_b8e5c25e839e08398b7dc3f83bc41029c54625b1";

    const handler = window.PaystackPop.setup({
      key: paystackPublicKey,
      email: email,
      amount: Math.round(effectiveAmount * 100), // Paystack requires amount in Kobo
      currency: "NGN",
      ref: `PADIC_${Date.now()}_${Math.floor(Math.random() * 1000000)}`,
      metadata: {
        custom_fields: [
          {
            display_name: "Donor Name",
            variable_name: "donor_name",
            value: fullName || "Anonymous Supporter"
          },
          {
            display_name: "Designated Cause",
            variable_name: "designated_cause",
            value: cause
          }
        ]
      },
      callback: function (response) {
        setIsProcessing(false);
        setPaymentSuccess({
          reference: response.reference,
          amount: effectiveAmount,
          donor: fullName || "Supporter",
          email: email,
          cause: cause
        });
      },
      onClose: function () {
        setIsProcessing(false);
      }
    });

    handler.openIframe();
  };

  return (
    <>
      <BannerInner
        title="Support Frontline Rainforest Protection"
        subtitle="100% of every designated contribution directly equips indigenous Eco-Guards, funds native tree nurseries, and safeguards Cross River wildlife."
        bgImage="/assets/images/landscapes/afi-mountain-forest.jpg"
      />

      <section className="py-5 bg-white position-relative" style={{ paddingTop: "3.5rem" }}>
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="row justify-content-center">
            <div className="col-lg-10 col-xl-9">
              
              {/* Header */}
              <div className="text-center mb-5">
                <h2
                  className="fw-bold mb-3"
                  style={{
                    fontFamily: "'Roboto', sans-serif",
                    color: "#000000",
                    fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)",
                  }}
                >
                  Power Frontline Rainforest Protection
                </h2>
                <p className="fs-6 mb-0" style={{ color: "#4a4a4a", maxWidth: "680px", margin: "0 auto", lineHeight: 1.65 }}>
                  100% of your tax-effective donations directly equip indigenous Eco-Guards, fund native tree nurseries, and safeguard primary rainforest habitats across Cross River State.
                </p>
              </div>

              {/* Payment Success Card */}
              {paymentSuccess && (
                <div className="card border-0 shadow-sm rounded-3 p-4 p-md-5 mb-5 text-center bg-white border-top border-4 border-success">
                  <div
                    className="rounded-circle bg-success bg-opacity-10 text-success d-inline-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{ width: "64px", height: "64px" }}
                  >
                    <iconify-icon icon="lucide:check-circle-2" className="fs-1"></iconify-icon>
                  </div>
                  <h3 className="fw-bold text-dark mb-2">Thank You for Your Generous Donation!</h3>
                  <p className="text-muted fs-6 mb-4">
                    Your contribution of <strong>₦{paymentSuccess.amount.toLocaleString()}</strong> has been securely received via Paystack.
                  </p>
                  <div className="p-3 bg-light rounded-2 text-start d-inline-block mx-auto mb-4 fs-7" style={{ maxWidth: "480px", width: "100%" }}>
                    <div className="mb-1"><strong>Payment Reference:</strong> {paymentSuccess.reference}</div>
                    <div className="mb-1"><strong>Donor Email:</strong> {paymentSuccess.email}</div>
                    <div><strong>Designated Impact:</strong> {paymentSuccess.cause}</div>
                  </div>
                  <div>
                    <button
                      onClick={() => setPaymentSuccess(null)}
                      className="btn fw-semibold text-white px-4 py-2"
                      style={{ backgroundColor: "#6CA121", borderRadius: "2px", border: "none" }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
                    >
                      Make Another Donation
                    </button>
                  </div>
                </div>
              )}

              {/* Interactive Donation Form Card */}
              <div className="card border-0 shadow-sm rounded-3 bg-white p-4 p-md-5 mb-5">
                <form onSubmit={handlePaystackPayment}>
                  
                  {/* Step 1: Select Amount */}
                  <div className="mb-4">
                    <label className="form-label fw-bold text-dark mb-3">
                      1. Choose Contribution Amount (NGN)
                    </label>
                    <div className="row g-2 mb-3">
                      {presetAmounts.map((preset) => {
                        const isSelected = !customAmount && amount === preset.value;
                        return (
                          <div key={preset.value} className="col-6 col-md-4">
                            <button
                              type="button"
                              onClick={() => {
                                setAmount(preset.value);
                                setCustomAmount("");
                              }}
                              className="w-100 p-3 text-start border transition-all h-100"
                              style={{
                                borderRadius: "3px",
                                backgroundColor: isSelected ? "#eef3ec" : "#FFFFFF",
                                borderColor: isSelected ? "#6CA121" : "#E2E8F0",
                                borderWidth: isSelected ? "2px" : "1px",
                                cursor: "pointer"
                              }}
                            >
                              <span
                                className="d-block fw-bold"
                                style={{
                                  color: isSelected ? "#6CA121" : "#1A202C",
                                  fontSize: "1.1rem"
                                }}
                              >
                                {preset.label}
                              </span>
                              <small className="text-muted fs-8 d-block mt-1">
                                {preset.desc}
                              </small>
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {/* Custom Amount Field */}
                    <div className="input-group">
                      <span className="input-group-text bg-light text-dark fw-bold border-end-0">₦</span>
                      <input
                        type="number"
                        min="500"
                        step="100"
                        className="form-control"
                        placeholder="Or enter custom amount in Naira (min ₦500)"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        style={{ borderColor: customAmount ? "#6CA121" : "#E2E8F0" }}
                      />
                    </div>
                  </div>

                  {/* Step 2: Direct Impact Area */}
                  <div className="mb-4">
                    <label className="form-label fw-bold text-dark mb-2">
                      2. Designate Impact Area
                    </label>
                    <select
                      className="form-select"
                      value={cause}
                      onChange={(e) => setCause(e.target.value)}
                      style={{ borderRadius: "2px", borderColor: "#CBD5E1" }}
                    >
                      <option value="forest-management">Forest Management &amp; Wildfire Prevention Patrols</option>
                      <option value="forest-restoration">Forest Restoration &amp; Native Shaded Tree Nurseries</option>
                      <option value="bee-farming">Regenerative Bee Farming &amp; Buffer Livelihoods</option>
                      <option value="general-conservation">Where Most Needed (Frontline Rainforest Defense)</option>
                    </select>
                  </div>

                  {/* Step 3: Donor Details */}
                  <div className="mb-4">
                    <label className="form-label fw-bold text-dark mb-2">
                      3. Donor Information
                    </label>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Your Full Name (or leave blank for Anonymous)"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          style={{ borderRadius: "2px" }}
                        />
                      </div>
                      <div className="col-md-6">
                        <input
                          type="email"
                          required
                          className="form-control"
                          placeholder="Email Address (for Paystack receipt) *"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          style={{ borderRadius: "2px" }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Error Notification */}
                  {errorMessage && (
                    <div className="alert alert-danger py-2 px-3 mb-4 fs-7" role="alert">
                      {errorMessage}
                    </div>
                  )}

                  {/* Submit Button with Paystack Brand Badge */}
                  <div className="d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="btn fw-bold text-white d-inline-flex align-items-center justify-content-center text-uppercase w-100 w-sm-auto"
                      style={{
                        backgroundColor: "#6CA121",
                        borderColor: "#6CA121",
                        borderRadius: "2px",
                        padding: "12px 36px",
                        fontSize: "0.95rem",
                        letterSpacing: "0.04em",
                        minWidth: "220px",
                        transition: "background-color 0.2s ease"
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
                    >
                      {isProcessing ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Connecting to Paystack...
                        </>
                      ) : (
                        `Donate ₦${(effectiveAmount || 0).toLocaleString()} Now`
                      )}
                    </button>

                    <div className="d-flex align-items-center gap-2 text-muted fs-8">
                      <iconify-icon icon="lucide:shield-check" className="text-success fs-5"></iconify-icon>
                      <span>Secured by Paystack (Card, Transfer, USSD &amp; Apple Pay)</span>
                    </div>
                  </div>

                </form>
              </div>

              {/* Alternative Giving Channels: Direct Bank Wire & Grants */}
              <div className="row g-4 mb-5">
                {/* Direct Bank Wire */}
                <div className="col-md-6">
                  <div className="card border-0 shadow-sm rounded-3 p-4 bg-white h-100">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <span
                        className="rounded-circle bg-light d-flex align-items-center justify-content-center"
                        style={{ width: "42px", height: "42px", color: "#EB6100" }}
                      >
                        <iconify-icon icon="lucide:building-2" className="fs-5"></iconify-icon>
                      </span>
                      <h5 className="fw-bold mb-0 text-dark">Direct Wire / Corporate Transfer</h5>
                    </div>
                    <p className="text-muted fs-7 mb-3">
                      For large corporate grants, direct institutional endowment wires, or statutory transfers:
                    </p>
                    <div className="p-3 bg-light rounded-2 border fs-7 mb-3">
                      <div className="mb-1"><strong>Account Name:</strong> PANACEA FOR DEV &amp; INFRA CHALLENGES FOR AFRICA INITIATIVE</div>
                      <div className="mb-1"><strong>Bank:</strong> First Bank of Nigeria / Zenith Bank</div>
                      <div className="mb-1"><strong>Currency:</strong> NGN / USD Dedicated Non-Profit Accounts</div>
                      <div><strong>Inquiries:</strong> info@padicafrica.com</div>
                    </div>
                    <small className="text-muted fs-8">
                      Please email transaction confirmation receipts to <strong>info@padicafrica.com</strong> for audited acknowledgment and tax receipts.
                    </small>
                  </div>
                </div>

                {/* Bilateral Partnerships & Grants */}
                <div className="col-md-6">
                  <div className="card border-0 shadow-sm rounded-3 p-4 bg-white h-100">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <span
                        className="rounded-circle bg-light d-flex align-items-center justify-content-center text-dark"
                        style={{ width: "42px", height: "42px" }}
                      >
                        <iconify-icon icon="lucide:globe" className="fs-5"></iconify-icon>
                      </span>
                      <h5 className="fw-bold mb-0 text-dark">Bilateral Foundations &amp; Grants</h5>
                    </div>
                    <p className="text-muted fs-7 mb-3">
                      For international environmental foundations (CEPF, Rainforest Rescue, IUCN) and philanthropic trusts:
                    </p>
                    <ul className="list-unstyled d-flex flex-column gap-2 fs-7 text-muted mb-4">
                      <li className="d-flex align-items-center gap-2">
                        <iconify-icon icon="lucide:check-circle-2" className="text-success"></iconify-icon>
                        <span>CAC Registered Non-Profit &amp; SCUML Certified</span>
                      </li>
                      <li className="d-flex align-items-center gap-2">
                        <iconify-icon icon="lucide:check-circle-2" className="text-success"></iconify-icon>
                        <span>Full Annual Audits &amp; Financial Governance</span>
                      </li>
                      <li className="d-flex align-items-center gap-2">
                        <iconify-icon icon="lucide:check-circle-2" className="text-success"></iconify-icon>
                        <span>Cross River State Forestry Commission MoU</span>
                      </li>
                    </ul>
                    <Link
                      to="/contact"
                      className="btn fw-bold text-white text-uppercase py-2 text-decoration-none mt-auto"
                      style={{
                        backgroundColor: "#6CA121",
                        borderColor: "#6CA121",
                        borderRadius: "2px",
                        fontSize: "0.85rem",
                        transition: "background-color 0.2s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
                    >
                      Contact Secretariat
                    </Link>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}

