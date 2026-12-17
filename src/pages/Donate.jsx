import { useState } from "react";
import { Link } from "react-router-dom";
import BannerInner from "../components/common/BannerInner";
import {
  RECIPIENT_EMAIL,
  sendDonationConfirmation,
  sendContactEmail,
} from "../services/mailService";

const CURRENCIES = {
  USD: { code: "USD", symbol: "$", min: 5 },
  EUR: { code: "EUR", symbol: "€", min: 5 },
  NGN: { code: "NGN", symbol: "₦", min: 1000 },
};

const IMPACT_BOXES = [
  {
    id: "cocoa-seedlings",
    title: "Donate shade-grown cocoa & native seedlings for farmers in Nigeria",
    description:
      "Cocoa farming is vital in Cross River State but can drive deforestation. Support smallholder farmers with shade-tolerant native and cocoa seedlings so they boost yields without clearing more primary rainforest. Fund 20 resilient seedlings for forest-edge families.",
    image: "/assets/images/nursery/nursery-ebony.jpg",
    amounts: { USD: 20, EUR: 20, NGN: 25000 },
  },
  {
    id: "primate-protection",
    title: "Protect the endangered Cross River gorillas & drill monkeys!",
    description:
      "Fewer than 300 Cross River gorillas survive in the wild. Support indigenous wildlife monitors across Iko-Esai and Afi Mountain to track primate corridors, clear illegal wire snares, and safeguard critical forest nesting habitats.",
    image: "/assets/images/wildlife/cross-river-gorilla.jpg",
    amounts: { USD: 30, EUR: 30, NGN: 40000 },
  },
  {
    id: "forest-patrols",
    title: "Support community Eco-Guard forest patrols against poaching & logging!",
    description:
      "Community-elected Eco-Guards deter poachers and illegal loggers, confiscate unauthorized chainsaws, and document endangered wildlife sightings across 80,000+ hectares. Finance field boots, GPS units, and patrol rations for a ranger team.",
    image: "/assets/images/portfolio/forest-management-patrol.jpg",
    amounts: { USD: 50, EUR: 50, NGN: 65000 },
  },
  {
    id: "beekeeping-livelihoods",
    title: "Fund regenerative beekeeping for forest-edge communities!",
    description:
      "Rainforest areas managed by thriving local communities are best protected from overexploitation. Modern top-bar beehives provide sustainable, fire-free honey income while peacefully deterring wildlife crop raids along buffer zones.",
    image: "/assets/images/portfolio/bee-hive-topbar.jpg",
    amounts: { USD: 80, EUR: 80, NGN: 100000 },
  },
  {
    id: "native-nursery-block",
    title: "Sponsor a community-managed native hardwood tree nursery block!",
    description:
      "Women and youth nursery collectives cultivate indigenous hardwoods—ebony, bush mango, and mahogany—to reconnect fragmented rainforest corridors and strengthen rural household livelihoods. Sponsor a full community seedbed block.",
    image: "/assets/images/nursery/community-nursery-tending.jpg",
    amounts: { USD: 120, EUR: 120, NGN: 150000 },
  },
];

export default function Donate() {
  const fontStack = "'Roboto', sans-serif";
  const gbGreen = "#6CA121";
  const gbGreenHover = "#5b891c";
  const gbEarth = "#000000";
  const gbSage = "#eef3ec";

  const flutterwaveKey = (import.meta.env.VITE_FLUTTERWAVE_PUBLIC_KEY || "").trim();
  const hostedCheckoutUrl = (import.meta.env.VITE_DONATION_CHECKOUT_URL || "").trim();
  const hasFlutterwave =
    Boolean(flutterwaveKey) &&
    !flutterwaveKey.startsWith("your_") &&
    !flutterwaveKey.includes("YOUR_");
  const hasHostedLink = Boolean(hostedCheckoutUrl);
  const hasOnlineCheckout = hasFlutterwave || hasHostedLink;

  const [currencyCode, setCurrencyCode] = useState("USD");
  const [selectedBoxId, setSelectedBoxId] = useState(IMPACT_BOXES[0].id);
  const [selectedCause, setSelectedCause] = useState(IMPACT_BOXES[0].title);
  const [amount, setAmount] = useState(IMPACT_BOXES[0].amounts.USD);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentTab, setPaymentTab] = useState(hasOnlineCheckout ? "online" : "transfer");

  // Donor form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [senderBank, setSenderBank] = useState("");
  const [transferRef, setTransferRef] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(null);
  const [copiedKey, setCopiedKey] = useState("");

  // Membership quick-join state
  const [showMemberForm, setShowMemberForm] = useState(false);
  const [memberTier, setMemberTier] = useState("Single Membership ($30 / ₦35,000 per year)");
  const [memberName, setMemberName] = useState("");
  const [memberEmail, setMemberEmail] = useState("");
  const [memberSending, setMemberSending] = useState(false);
  const [memberSuccess, setMemberSuccess] = useState(false);
  const [memberError, setMemberError] = useState("");

  const activeCurrency = CURRENCIES[currencyCode];
  const effectiveAmount = customAmount ? parseFloat(customAmount) : amount;

  const labelStyle = {
    display: "block",
    fontFamily: fontStack,
    fontSize: "0.86rem",
    fontWeight: 600,
    color: "#1a1a1a",
    marginBottom: "6px",
  };

  const scrollToElement = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCurrencyChange = (nextCode) => {
    setCurrencyCode(nextCode);
    const currentBox = IMPACT_BOXES.find((b) => b.id === selectedBoxId) || IMPACT_BOXES[0];
    setAmount(currentBox.amounts[nextCode]);
    setCustomAmount("");
    setErrorMessage("");
  };

  const handleChooseImpactBox = (box) => {
    setSelectedBoxId(box.id);
    setSelectedCause(box.title);
    setAmount(box.amounts[currencyCode]);
    setCustomAmount("");
    setPaymentSuccess(null);
    setErrorMessage("");
    scrollToElement("donate-checkout");
  };

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 2200);
    } catch {
      setCopiedKey("");
    }
  };

  const handleMemberSubmit = async (e) => {
    e.preventDefault();
    setMemberError("");
    if (!memberName.trim() || !memberEmail.trim()) {
      setMemberError("Please enter your full name and email address.");
      return;
    }
    setMemberSending(true);
    try {
      await sendContactEmail({
        name: memberName,
        email: memberEmail,
        inquiryType: `PADIC-Africa Membership Application — ${memberTier}`,
        message: `New PADIC-Africa conservation membership registration.\n\nSelected Tier: ${memberTier}\nApplicant Name: ${memberName}\nEmail: ${memberEmail}`,
      });
      setMemberSuccess(true);
      setMemberName("");
      setMemberEmail("");
    } catch (err) {
      setMemberError(err?.message || "Could not submit membership request right now.");
    } finally {
      setMemberSending(false);
    }
  };

  const validateDonation = () => {
    setErrorMessage("");
    if (!effectiveAmount || Number.isNaN(effectiveAmount) || effectiveAmount < activeCurrency.min) {
      setErrorMessage(
        `Minimum donation amount is ${activeCurrency.symbol}${activeCurrency.min.toLocaleString()}.`
      );
      return false;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage("Please enter a valid email address so we can issue your receipt.");
      return false;
    }
    return true;
  };

  const handleOnlinePayment = (e) => {
    e.preventDefault();
    if (!validateDonation()) return;

    if (!hasFlutterwave && hasHostedLink) {
      window.open(hostedCheckoutUrl, "_blank", "noopener,noreferrer");
      return;
    }

    if (!hasFlutterwave) {
      setErrorMessage(
        "Online Card / Google Pay checkout requires adding your Flutterwave Public Key or Selar checkout URL in .env. Please use Direct Bank / Wire Transfer to donate immediately."
      );
      return;
    }

    if (typeof window.FlutterwaveCheckout !== "function") {
      setErrorMessage(
        "Flutterwave checkout is loading or unreachable. Please try Direct Bank / Wire Transfer."
      );
      return;
    }

    setIsProcessing(true);
    const txRef = `PADIC_${Date.now()}_${Math.floor(Math.random() * 100000)}`;

    try {
      window.FlutterwaveCheckout({
        public_key: flutterwaveKey,
        tx_ref: txRef,
        amount: effectiveAmount,
        currency: activeCurrency.code,
        payment_options: "card, googlepay, applepay, banktransfer, ussd",
        customer: {
          email: email.trim(),
          name: fullName.trim() || "PADIC-Africa Supporter",
        },
        meta: { designated_cause: selectedCause },
        customizations: {
          title: "PADIC-Africa",
          description: selectedCause,
          logo: `${window.location.origin}/assets/images/logos/padic-icon-192.png`,
        },
        callback: async (response) => {
          setIsProcessing(false);
          const refId = String(response?.transaction_id || response?.tx_ref || txRef);
          setPaymentSuccess({
            mode: "online",
            reference: refId,
            currencySymbol: activeCurrency.symbol,
            currencyCode: activeCurrency.code,
            amount: effectiveAmount,
            email: email.trim(),
            cause: selectedCause,
          });
          try {
            await sendDonationConfirmation({
              name: fullName,
              email,
              currency: activeCurrency.code,
              amount: effectiveAmount,
              cause: selectedCause,
              paymentMethod: "Flutterwave (Card / Google Pay / Apple Pay)",
              reference: refId,
            });
          } catch {
            // Non-blocking notification
          }
        },
        onclose: () => setIsProcessing(false),
      });
    } catch (err) {
      setIsProcessing(false);
      setErrorMessage(err?.message || "Unable to open checkout right now.");
    }
  };

  const handleBankTransferConfirm = async (e) => {
    e.preventDefault();
    if (!validateDonation()) return;

    setIsProcessing(true);
    try {
      await sendDonationConfirmation({
        name: fullName,
        email,
        currency: activeCurrency.code,
        amount: effectiveAmount,
        cause: selectedCause,
        paymentMethod: "Direct Bank / International Wire Transfer",
        reference: transferRef,
        bankOrChannel: senderBank,
      });

      setPaymentSuccess({
        mode: "transfer",
        reference: transferRef.trim() || "Notified Secretariat",
        currencySymbol: activeCurrency.symbol,
        currencyCode: activeCurrency.code,
        amount: effectiveAmount,
        email: email.trim(),
        cause: selectedCause,
      });
      setTransferRef("");
      setSenderBank("");
    } catch (err) {
      setErrorMessage(
        err?.message || "Could not send confirmation right now. Please email padicafrica198@gmail.com."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-white">
      {/* 1. Unified Sub-Page Hero Banner */}
      <BannerInner
        titleTop="MEMBERSHIP &"
        titleAccent="DONATIONS"
      />

      {/* =====================================================================
          2. GREEN BOOTS SECTION 1 (.donate-1): Lead Intro + Did You Know Callout
         ===================================================================== */}
      <section
        className="bg-white"
        style={{
          paddingTop: "clamp(3.5rem, 6vw, 5rem)",
          paddingBottom: "clamp(2.5rem, 4vw, 3.5rem)",
        }}
      >
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-12 col-lg-8">
              <p
                className="mb-0"
                style={{
                  fontFamily: fontStack,
                  color: "#1a1a1a",
                  fontSize: "clamp(1.22rem, 2.2vw, 1.55rem)",
                  lineHeight: 1.58,
                  fontWeight: 400,
                }}
              >
                Cross River State’s tropical rainforests are treasure troves of biodiversity and, as
                vital carbon reservoirs, an essential pillar of global climate protection. Help us
                preserve this unique ecosystem with indigenous communities on the frontline.
              </p>
            </div>

            <div className="col-12 col-lg-4">
              <div
                className="p-4"
                style={{
                  backgroundColor: gbSage,
                  borderRadius: "6px",
                  borderLeft: `4px solid ${gbGreen}`,
                }}
              >
                <p
                  className="mb-0"
                  style={{
                    fontFamily: fontStack,
                    color: "#2c2c2c",
                    fontSize: "0.96rem",
                    lineHeight: 1.65,
                  }}
                >
                  <strong style={{ color: gbEarth, display: "block", marginBottom: "4px" }}>
                    Did you know that...?
                  </strong>
                  100% of every designated donation goes directly to field conservation. PADIC-Africa
                  is a registered non-profit (<strong>CAC/IT/NO 18919</strong> &amp; SCUML
                  certified) and issues official receipts for every contribution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. GREEN BOOTS SECTION 2 (.donate-2): "Choose how you want to support us"
             Two Equal Soft-Sage Editorial Cards: Become a Member | Donate!
         ===================================================================== */}
      <section
        className="bg-white"
        style={{
          paddingTop: "clamp(1.5rem, 3vw, 2.5rem)",
          paddingBottom: "clamp(3.5rem, 6vw, 5rem)",
        }}
      >
        <div className="container" style={{ maxWidth: "1140px" }}>
          <h2
            className="fw-bold mb-4 pb-1"
            style={{
              fontFamily: fontStack,
              color: gbEarth,
              fontSize: "clamp(1.75rem, 3.2vw, 2.35rem)",
              lineHeight: 1.2,
            }}
          >
            Choose how you want to support us
          </h2>

          <div className="row g-4 align-items-stretch">
            {/* Left Option Card: Become a Member */}
            <div className="col-12 col-lg-6 d-flex">
              <div
                className="w-100 p-4 p-lg-5 d-flex flex-column justify-content-between"
                style={{
                  backgroundColor: gbSage,
                  borderRadius: "6px",
                  boxShadow: "0 10px 28px rgba(16, 38, 14, 0.04)",
                }}
              >
                <div>
                  <h3
                    className="fw-bold mb-3"
                    style={{
                      fontFamily: fontStack,
                      color: gbEarth,
                      fontSize: "1.55rem",
                    }}
                  >
                    Become a member
                  </h3>
                  <p style={{ color: "#2c2c2c", fontSize: "0.98rem", lineHeight: 1.68 }}>
                    Become a conservation member and stand directly behind our work protecting
                    Nigeria’s last primary rainforests.
                  </p>
                  <p className="mb-2 fw-bold" style={{ color: gbEarth, fontSize: "1rem" }}>
                    Single membership — $30 / ₦35,000 per year
                  </p>
                  <p className="mb-3 fw-bold" style={{ color: gbEarth, fontSize: "1rem" }}>
                    Family &amp; Partner membership — $60 / ₦75,000 per year
                  </p>
                  <p style={{ color: "#2c2c2c", fontSize: "0.96rem", lineHeight: 1.65 }}>
                    As a member you will receive our annual impact report, frontline field dispatches
                    from our Eco-Guards, and invitations to partner updates.
                  </p>
                  <p className="mb-4" style={{ color: "#2c2c2c", fontSize: "0.95rem" }}>
                    Write to us anytime at{" "}
                    <a
                      href={`mailto:${RECIPIENT_EMAIL}`}
                      className="fw-semibold text-decoration-underline"
                      style={{ color: gbGreen }}
                    >
                      {RECIPIENT_EMAIL}
                    </a>
                  </p>
                </div>

                <div>
                  {!showMemberForm ? (
                    <button
                      type="button"
                      onClick={() => {
                        setShowMemberForm(true);
                        setMemberSuccess(false);
                      }}
                      className="btn fw-semibold text-white d-inline-flex align-items-center gap-2"
                      style={{
                        backgroundColor: gbGreen,
                        border: "none",
                        borderRadius: "6rem",
                        padding: "0.8rem 1.9rem",
                        fontFamily: fontStack,
                        fontSize: "0.95rem",
                        transition: "background-color 0.2s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
                    >
                      <span>Become a member</span>
                      <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                    </button>
                  ) : memberSuccess ? (
                    <div
                      className="bg-white p-3"
                      style={{ borderRadius: "6px", borderLeft: `4px solid ${gbGreen}` }}
                    >
                      <strong className="d-block mb-1" style={{ color: gbEarth }}>
                        Membership request sent!
                      </strong>
                      <span style={{ color: "#3a3a3a", fontSize: "0.9rem" }}>
                        Our secretariat at {RECIPIENT_EMAIL} will follow up with your welcome packet.
                      </span>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleMemberSubmit}
                      className="bg-white p-3 p-sm-4 d-flex flex-column gap-3"
                      style={{ borderRadius: "6px", border: "1px solid #dce5d9" }}
                    >
                      <select
                        className="form-select padic-contact-input"
                        value={memberTier}
                        onChange={(e) => setMemberTier(e.target.value)}
                      >
                        <option value="Single Membership ($30 / ₦35,000 per year)">
                          Single Membership — $30 / ₦35,000 per year
                        </option>
                        <option value="Family & Partner Membership ($60 / ₦75,000 per year)">
                          Family &amp; Partner Membership — $60 / ₦75,000 per year
                        </option>
                      </select>
                      <input
                        type="text"
                        required
                        className="form-control padic-contact-input"
                        placeholder="Your Full Name *"
                        value={memberName}
                        onChange={(e) => setMemberName(e.target.value)}
                      />
                      <input
                        type="email"
                        required
                        className="form-control padic-contact-input"
                        placeholder="Your Email Address *"
                        value={memberEmail}
                        onChange={(e) => setMemberEmail(e.target.value)}
                      />
                      {memberError && (
                        <div className="text-danger" style={{ fontSize: "0.86rem" }}>
                          {memberError}
                        </div>
                      )}
                      <div className="d-flex flex-wrap gap-2">
                        <button
                          type="submit"
                          disabled={memberSending}
                          className="btn fw-semibold text-white"
                          style={{
                            backgroundColor: gbGreen,
                            border: "none",
                            borderRadius: "6rem",
                            padding: "0.65rem 1.5rem",
                            fontSize: "0.9rem",
                          }}
                        >
                          {memberSending ? "Submitting..." : "Submit Application"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowMemberForm(false)}
                          className="btn fw-semibold"
                          style={{
                            backgroundColor: "transparent",
                            color: "#4a554c",
                            border: "1px solid #ccd6ca",
                            borderRadius: "6rem",
                            padding: "0.65rem 1.25rem",
                            fontSize: "0.88rem",
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>

            {/* Right Option Card: Donate! */}
            <div className="col-12 col-lg-6 d-flex">
              <div
                className="w-100 p-4 p-lg-5 d-flex flex-column justify-content-between"
                style={{
                  backgroundColor: gbSage,
                  borderRadius: "6px",
                  boxShadow: "0 10px 28px rgba(16, 38, 14, 0.04)",
                }}
              >
                <div>
                  <h3
                    className="fw-bold mb-3"
                    style={{
                      fontFamily: fontStack,
                      color: gbEarth,
                      fontSize: "1.55rem",
                    }}
                  >
                    Donate!
                  </h3>

                  <div className="mb-4">
                    <button
                      type="button"
                      onClick={() => scrollToElement("spenden-boxes")}
                      className="btn fw-semibold text-white d-inline-flex align-items-center gap-2"
                      style={{
                        backgroundColor: gbGreen,
                        border: "none",
                        borderRadius: "6rem",
                        padding: "0.85rem 2.1rem",
                        fontFamily: fontStack,
                        fontSize: "0.98rem",
                        transition: "background-color 0.2s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
                    >
                      <span>Donate online</span>
                      <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                    </button>
                  </div>

                  <p className="mb-3" style={{ color: "#2c2c2c", fontSize: "0.98rem", lineHeight: 1.65 }}>
                    Or choose a donation amount and transfer it directly to our dedicated non-profit
                    account (0% gateway fees):
                  </p>

                  <div
                    className="bg-white p-3 p-sm-4 mb-3"
                    style={{
                      borderRadius: "6px",
                      border: "1px solid #dce5d9",
                      fontSize: "0.92rem",
                      lineHeight: 1.7,
                      color: "#222222",
                    }}
                  >
                    <div>
                      <strong>Recipient:</strong> PADIC-Africa (Panacea for Dev &amp; Infra
                      Challenges for Africa Initiative)
                    </div>
                    <div>
                      <strong>Location:</strong> Calabar, Cross River State, Nigeria
                    </div>
                    <div>
                      <strong>Banks:</strong> First Bank of Nigeria / Zenith Bank (NGN &amp; USD/EUR
                      Domiciliary)
                    </div>
                    <div>
                      <strong>Wire &amp; Receipt Desk:</strong>{" "}
                      <a
                        href={`mailto:${RECIPIENT_EMAIL}`}
                        className="fw-semibold text-decoration-none"
                        style={{ color: gbGreen }}
                      >
                        {RECIPIENT_EMAIL}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="d-flex flex-wrap align-items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy("email", RECIPIENT_EMAIL)}
                    className="btn btn-sm fw-semibold text-white"
                    style={{
                      backgroundColor: copiedKey === "email" ? "#10260e" : gbGreen,
                      border: "none",
                      borderRadius: "6rem",
                      padding: "0.45rem 1.15rem",
                      fontSize: "0.84rem",
                    }}
                  >
                    {copiedKey === "email" ? "Email Copied!" : "Copy Receipt Email"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentTab("transfer");
                      scrollToElement("donate-checkout");
                    }}
                    className="btn btn-sm fw-semibold"
                    style={{
                      backgroundColor: "#ffffff",
                      color: gbEarth,
                      border: `1.5px solid ${gbGreen}`,
                      borderRadius: "6rem",
                      padding: "0.42rem 1.15rem",
                      fontSize: "0.84rem",
                    }}
                  >
                    Confirm a Transfer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. GREEN BOOTS SECTION 3 (.spenden-boxes): "What your donation will do"
             Signature Impact Cards with Circular Green Price Badges
         ===================================================================== */}
      <section
        id="spenden-boxes"
        style={{
          backgroundColor: "#f7faf6",
          paddingTop: "clamp(3.5rem, 6vw, 5rem)",
          paddingBottom: "clamp(3.5rem, 6vw, 5rem)",
        }}
      >
        <div className="container" style={{ maxWidth: "1140px" }}>
          <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
            <div>
              <h2
                className="fw-bold mb-1"
                style={{
                  fontFamily: fontStack,
                  color: gbEarth,
                  fontSize: "clamp(1.75rem, 3.2vw, 2.4rem)",
                  lineHeight: 1.2,
                }}
              >
                What your donation will do
              </h2>
              <p className="mb-0" style={{ color: "#4a554c", fontSize: "0.98rem" }}>
                Select any frontline project below to pre-fill your contribution.
              </p>
            </div>

            {/* Currency Switcher for Price Circles */}
            <div
              className="d-inline-flex gap-1 p-1 bg-white"
              style={{ borderRadius: "6rem", border: "1px solid #dce5d9" }}
            >
              {Object.keys(CURRENCIES).map((code) => {
                const selected = currencyCode === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleCurrencyChange(code)}
                    className="btn btn-sm fw-semibold"
                    style={{
                      backgroundColor: selected ? gbGreen : "transparent",
                      color: selected ? "#ffffff" : gbEarth,
                      border: "none",
                      borderRadius: "6rem",
                      padding: "6px 16px",
                      fontSize: "0.84rem",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {CURRENCIES[code].symbol} {code}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5 Green Boots Signature Impact Cards (3 + 2 Centered Grid) */}
          <div className="row g-4 justify-content-center align-items-stretch">
            {IMPACT_BOXES.map((box) => {
              const boxAmount = box.amounts[currencyCode];
              const formattedPrice = `${activeCurrency.symbol}${boxAmount.toLocaleString()}`;
              const isSelected = selectedBoxId === box.id;

              return (
                <div key={box.id} className="col-12 col-md-6 col-lg-4 d-flex">
                  <article
                    className="w-100 d-flex flex-column overflow-hidden bg-white"
                    style={{
                      borderRadius: "6px",
                      border: isSelected ? `2px solid ${gbGreen}` : "1px solid #e2ebe0",
                      boxShadow: "0 12px 32px rgba(16, 38, 14, 0.06)",
                      transition: "transform 0.25s ease, box-shadow 0.25s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-4px)";
                      e.currentTarget.style.boxShadow = "0 18px 38px rgba(16, 38, 14, 0.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 12px 32px rgba(16, 38, 14, 0.06)";
                    }}
                  >
                    {/* Card Photo */}
                    <div style={{ aspectRatio: "4 / 3", overflow: "hidden", position: "relative" }}>
                      <img
                        src={box.image}
                        alt={box.title}
                        loading="lazy"
                        className="w-100 h-100 object-fit-cover"
                        style={{ transition: "transform 0.45s ease" }}
                      />
                    </div>

                    {/* Card Body with Overlapping Circular Price Badge (.price-circle) */}
                    <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between position-relative">
                      {/* Signature Green Boots Circular Price Badge */}
                      <div
                        className="d-flex align-items-center justify-content-center text-white fw-bold text-center shadow-sm"
                        style={{
                          position: "absolute",
                          top: "-42px",
                          right: "20px",
                          width: "82px",
                          height: "82px",
                          borderRadius: "50%",
                          backgroundColor: gbGreen,
                          border: "4px solid #ffffff",
                          fontFamily: fontStack,
                          fontSize: currencyCode === "NGN" ? "0.86rem" : "1.12rem",
                          lineHeight: 1.1,
                          padding: "6px",
                        }}
                      >
                        <span>{formattedPrice}</span>
                      </div>

                      <div style={{ paddingTop: "1.6rem" }}>
                        <h4
                          className="fw-bold mb-3"
                          style={{
                            fontFamily: fontStack,
                            color: gbEarth,
                            fontSize: "1.2rem",
                            lineHeight: 1.32,
                          }}
                        >
                          {box.title}
                        </h4>
                        <p
                          className="mb-4"
                          style={{
                            color: "#3a3a3a",
                            fontSize: "0.93rem",
                            lineHeight: 1.65,
                          }}
                        >
                          {box.description}
                        </p>
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={() => handleChooseImpactBox(box)}
                          className="btn fw-semibold text-white d-inline-flex align-items-center gap-2"
                          style={{
                            backgroundColor: gbGreen,
                            border: "none",
                            borderRadius: "6rem",
                            padding: "0.7rem 1.65rem",
                            fontFamily: fontStack,
                            fontSize: "0.92rem",
                            transition: "background-color 0.2s ease",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
                          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
                        >
                          <span>Donate now</span>
                          <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. INTERACTIVE COMPLETE-YOUR-DONATION PANEL (#donate-checkout)
             Works Live via EmailJS Bank/Wire Confirmation + Flutterwave/Selar
         ===================================================================== */}
      <section
        id="donate-checkout"
        className="bg-white"
        style={{
          paddingTop: "clamp(3.5rem, 6vw, 5rem)",
          paddingBottom: "clamp(3rem, 5vw, 4.5rem)",
        }}
      >
        <div className="container" style={{ maxWidth: "820px" }}>
          <div
            className="p-4 p-md-5"
            style={{
              backgroundColor: gbSage,
              borderRadius: "8px",
              boxShadow: "0 14px 36px rgba(16, 38, 14, 0.06)",
            }}
          >
            {paymentSuccess ? (
              <div className="bg-white p-4 p-md-5 text-center" style={{ borderRadius: "6px" }}>
                <div
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 text-white"
                  style={{ width: "62px", height: "62px", backgroundColor: gbGreen }}
                >
                  <iconify-icon icon="lucide:check" className="fs-2"></iconify-icon>
                </div>
                <h3
                  className="fw-bold mb-2"
                  style={{ fontFamily: fontStack, color: gbEarth }}
                >
                  Thank You for Supporting Cross River Rainforests!
                </h3>
                <p className="mb-4 mx-auto" style={{ color: "#3a3a3a", maxWidth: "520px", fontSize: "0.96rem" }}>
                  {paymentSuccess.mode === "online" ? (
                    <>
                      Your gift of{" "}
                      <strong>
                        {paymentSuccess.currencySymbol}
                        {paymentSuccess.amount.toLocaleString()} ({paymentSuccess.currencyCode})
                      </strong>{" "}
                      has been received.
                    </>
                  ) : (
                    <>
                      Your transfer confirmation for{" "}
                      <strong>
                        {paymentSuccess.currencySymbol}
                        {paymentSuccess.amount.toLocaleString()} ({paymentSuccess.currencyCode})
                      </strong>{" "}
                      has been sent to <strong>{RECIPIENT_EMAIL}</strong>. We will verify and email
                      your official receipt to <strong>{paymentSuccess.email}</strong>.
                    </>
                  )}
                </p>
                <div
                  className="p-3 text-start mx-auto mb-4"
                  style={{
                    maxWidth: "480px",
                    backgroundColor: "#f7faf6",
                    border: "1px solid #dce5d9",
                    borderRadius: "6px",
                    fontSize: "0.88rem",
                  }}
                >
                  <div className="mb-1">
                    <strong>Reference:</strong> {paymentSuccess.reference}
                  </div>
                  <div className="mb-1">
                    <strong>Project:</strong> {paymentSuccess.cause}
                  </div>
                  <div>
                    <strong>Receipt Email:</strong> {paymentSuccess.email}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPaymentSuccess(null)}
                  className="btn fw-semibold text-white d-inline-flex align-items-center gap-2"
                  style={{
                    backgroundColor: gbGreen,
                    border: "none",
                    borderRadius: "6rem",
                    padding: "0.78rem 1.85rem",
                    fontSize: "0.94rem",
                  }}
                >
                  <span>Make Another Donation</span>
                  <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                </button>
              </div>
            ) : (
              <>
                <div className="text-center mb-4">
                  <h3
                    className="fw-bold mb-2"
                    style={{
                      fontFamily: fontStack,
                      color: gbEarth,
                      fontSize: "clamp(1.5rem, 2.8vw, 2rem)",
                    }}
                  >
                    Complete Your Contribution
                  </h3>
                  <p className="mb-0" style={{ color: "#3a3a3a", fontSize: "0.95rem" }}>
                    Selected project: <strong style={{ color: gbEarth }}>{selectedCause}</strong>
                  </p>
                </div>

                {/* Method Switcher */}
                <div
                  className="d-grid gap-2 mb-4 p-1 bg-white"
                  style={{
                    gridTemplateColumns: "1fr 1fr",
                    borderRadius: "6px",
                    border: "1px solid #dce5d9",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentTab("transfer");
                      setErrorMessage("");
                    }}
                    className="btn fw-semibold py-2 px-3 d-flex align-items-center justify-content-center gap-2"
                    style={{
                      backgroundColor: paymentTab === "transfer" ? gbGreen : "transparent",
                      color: paymentTab === "transfer" ? "#ffffff" : gbEarth,
                      border: "none",
                      borderRadius: "5px",
                      fontSize: "0.88rem",
                    }}
                  >
                    <iconify-icon icon="lucide:landmark" className="fs-6"></iconify-icon>
                    <span>Direct Bank / Wire Transfer</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPaymentTab("online");
                      setErrorMessage("");
                    }}
                    className="btn fw-semibold py-2 px-3 d-flex align-items-center justify-content-center gap-2"
                    style={{
                      backgroundColor: paymentTab === "online" ? gbGreen : "transparent",
                      color: paymentTab === "online" ? "#ffffff" : gbEarth,
                      border: "none",
                      borderRadius: "5px",
                      fontSize: "0.88rem",
                    }}
                  >
                    <iconify-icon icon="lucide:credit-card" className="fs-6"></iconify-icon>
                    <span>Card / Google Pay / Apple Pay</span>
                  </button>
                </div>

                <form
                  onSubmit={
                    paymentTab === "online" ? handleOnlinePayment : handleBankTransferConfirm
                  }
                  className="bg-white p-4 d-flex flex-column gap-3"
                  style={{ borderRadius: "6px", border: "1px solid #dce5d9" }}
                  noValidate
                >
                  {/* Amount & Currency Row */}
                  <div className="row g-3">
                    <div className="col-sm-4">
                      <label htmlFor="donate-currency" style={labelStyle}>
                        Currency
                      </label>
                      <select
                        id="donate-currency"
                        className="form-select padic-contact-input"
                        value={currencyCode}
                        onChange={(e) => handleCurrencyChange(e.target.value)}
                      >
                        <option value="USD">$ USD</option>
                        <option value="EUR">€ EUR</option>
                        <option value="NGN">₦ NGN</option>
                      </select>
                    </div>
                    <div className="col-sm-8">
                      <label htmlFor="donate-amount" style={labelStyle}>
                        Donation Amount ({activeCurrency.symbol})
                      </label>
                      <input
                        id="donate-amount"
                        type="number"
                        min={activeCurrency.min}
                        className="form-control padic-contact-input"
                        value={customAmount !== "" ? customAmount : amount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setErrorMessage("");
                        }}
                      />
                    </div>
                  </div>

                  {/* Cause Selector */}
                  <div>
                    <label htmlFor="donate-project" style={labelStyle}>
                      Designated Impact Project
                    </label>
                    <select
                      id="donate-project"
                      className="form-select padic-contact-input"
                      value={selectedCause}
                      onChange={(e) => setSelectedCause(e.target.value)}
                    >
                      {IMPACT_BOXES.map((b) => (
                        <option key={b.id} value={b.title}>
                          {b.title}
                        </option>
                      ))}
                      <option value="Where Most Needed (Frontline Rainforest Defense)">
                        Where Most Needed (Frontline Rainforest Defense)
                      </option>
                    </select>
                  </div>

                  {/* Donor Name & Email */}
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <label htmlFor="donor-name" style={labelStyle}>
                        Full Name <span style={{ color: "#7a867c", fontWeight: 400 }}>(optional)</span>
                      </label>
                      <input
                        id="donor-name"
                        type="text"
                        className="form-control padic-contact-input"
                        placeholder="Your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>
                    <div className="col-sm-6">
                      <label htmlFor="donor-email" style={labelStyle}>
                        Email Address (for receipt) <span style={{ color: "#dc2626" }}>*</span>
                      </label>
                      <input
                        id="donor-email"
                        type="email"
                        required
                        className="form-control padic-contact-input"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Extra fields for Bank/Wire Transfer */}
                  {paymentTab === "transfer" && (
                    <div className="row g-3">
                      <div className="col-sm-6">
                        <label htmlFor="sender-bank" style={labelStyle}>
                          Sender Bank / Wise / App{" "}
                          <span style={{ color: "#7a867c", fontWeight: 400 }}>(optional)</span>
                        </label>
                        <input
                          id="sender-bank"
                          type="text"
                          className="form-control padic-contact-input"
                          placeholder="e.g. GTBank, First Bank, Wise"
                          value={senderBank}
                          onChange={(e) => setSenderBank(e.target.value)}
                        />
                      </div>
                      <div className="col-sm-6">
                        <label htmlFor="transfer-ref" style={labelStyle}>
                          Transfer Reference{" "}
                          <span style={{ color: "#7a867c", fontWeight: 400 }}>(optional)</span>
                        </label>
                        <input
                          id="transfer-ref"
                          type="text"
                          className="form-control padic-contact-input"
                          placeholder="Reference ID (if already sent)"
                          value={transferRef}
                          onChange={(e) => setTransferRef(e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  {paymentTab === "online" && !hasOnlineCheckout && (
                    <div
                      className="p-3"
                      style={{
                        backgroundColor: "#f7faf6",
                        border: "1px solid #dce5d9",
                        borderRadius: "6px",
                        fontSize: "0.86rem",
                        color: "#2c2c2c",
                      }}
                    >
                      Online Card &amp; Google Pay checkout will activate automatically as soon as a{" "}
                      <strong>Flutterwave Public Key</strong> or <strong>Selar link</strong> is
                      added to <code>.env</code>. You can donate right away with 0% fees using the{" "}
                      <strong>Direct Bank / Wire Transfer</strong> tab.
                    </div>
                  )}

                  {errorMessage && (
                    <div
                      className="alert alert-danger py-2 px-3 mb-0"
                      role="alert"
                      style={{ borderRadius: "6px", fontSize: "0.88rem" }}
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div className="pt-2 d-flex flex-wrap align-items-center justify-content-between gap-3">
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="btn fw-semibold text-white d-inline-flex align-items-center gap-2"
                      style={{
                        backgroundColor: gbGreen,
                        border: "none",
                        borderRadius: "6rem",
                        padding: "0.85rem 2.1rem",
                        fontFamily: fontStack,
                        fontSize: "0.96rem",
                        opacity: isProcessing ? 0.8 : 1,
                      }}
                      onMouseEnter={(e) => {
                        if (!isProcessing) e.currentTarget.style.backgroundColor = gbGreenHover;
                      }}
                      onMouseLeave={(e) => {
                        if (!isProcessing) e.currentTarget.style.backgroundColor = gbGreen;
                      }}
                    >
                      {isProcessing ? (
                        <>
                          <span className="spinner-border spinner-border-sm" role="status"></span>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <span>
                            {paymentTab === "online"
                              ? `Donate ${activeCurrency.symbol}${(effectiveAmount || 0).toLocaleString()} Now`
                              : `Notify Secretariat (${activeCurrency.symbol}${(effectiveAmount || 0).toLocaleString()})`}
                          </span>
                          <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                        </>
                      )}
                    </button>

                    <span style={{ color: "#5c685e", fontSize: "0.84rem" }}>
                      Official receipt desk: <strong>{RECIPIENT_EMAIL}</strong>
                    </span>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. GREEN BOOTS SECTION 4 (.donors-launch): Thanks to Our Supporters
         ===================================================================== */}
      <section
        className="py-5 mb-4"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="container" style={{ maxWidth: "960px" }}>
          <div
            className="p-4 p-md-5 text-center"
            style={{
              backgroundColor: gbSage,
              borderRadius: "8px",
            }}
          >
            <p
              className="mx-auto mb-3"
              style={{
                fontFamily: fontStack,
                color: "#1a1a1a",
                fontSize: "clamp(1.1rem, 1.8vw, 1.32rem)",
                lineHeight: 1.65,
                maxWidth: "740px",
              }}
            >
              Thanks to the support of numerous people, indigenous communities, and conservation
              institutions, we have been able to achieve lasting protection for Cross River’s
              rainforests.
            </p>
            <Link
              to="/partners"
              className="btn fw-semibold text-white d-inline-flex align-items-center gap-2 text-decoration-none"
              style={{
                backgroundColor: gbGreen,
                border: "none",
                borderRadius: "6rem",
                padding: "0.8rem 2rem",
                fontFamily: fontStack,
                fontSize: "0.96rem",
                transition: "background-color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = gbGreenHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = gbGreen)}
            >
              <span>Click here for our sponsors and supporters</span>
              <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
