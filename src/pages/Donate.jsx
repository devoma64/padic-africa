import { useState } from "react";
import { Link } from "react-router-dom";
import BannerInner from "../components/common/BannerInner";
import {
  RECIPIENT_EMAIL,
  sendDonationConfirmation,
} from "../services/mailService";

const CURRENCIES = {
  NGN: {
    code: "NGN",
    symbol: "₦",
    min: 500,
    defaultAmount: 25000,
    presets: [
      { value: 10000, label: "₦10,000", desc: "Native seedling supplies" },
      { value: 25000, label: "₦25,000", desc: "Eco-Guard uniform & kit" },
      { value: 50000, label: "₦50,000", desc: "1 month patrol rations" },
      { value: 150000, label: "₦150,000", desc: "Full patrol unit support" },
      { value: 500000, label: "₦500,000", desc: "Community nursery block" },
    ],
  },
  USD: {
    code: "USD",
    symbol: "$",
    min: 5,
    defaultAmount: 35,
    presets: [
      { value: 15, label: "$15", desc: "Native seedling supplies" },
      { value: 35, label: "$35", desc: "Eco-Guard uniform & kit" },
      { value: 75, label: "$75", desc: "Monthly GPS patrol rations" },
      { value: 200, label: "$200", desc: "Top-bar beehive unit" },
      { value: 500, label: "$500", desc: "Community nursery block" },
    ],
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    min: 5,
    defaultAmount: 35,
    presets: [
      { value: 15, label: "€15", desc: "Native seedling supplies" },
      { value: 35, label: "€35", desc: "Eco-Guard uniform & kit" },
      { value: 75, label: "€75", desc: "Monthly GPS patrol rations" },
      { value: 200, label: "€200", desc: "Top-bar beehive unit" },
      { value: 500, label: "€500", desc: "Community nursery block" },
    ],
  },
};

const IMPACT_CAUSES = [
  {
    value: "Forest Management & Wildfire Prevention Patrols",
    label: "Forest Management & Wildfire Prevention Patrols",
  },
  {
    value: "Forest Restoration & Native Shaded Tree Nurseries",
    label: "Forest Restoration & Native Shaded Tree Nurseries",
  },
  {
    value: "Regenerative Bee Farming & Buffer Livelihoods",
    label: "Regenerative Bee Farming & Buffer Livelihoods",
  },
  {
    value: "Where Most Needed (Frontline Rainforest Defense)",
    label: "Where Most Needed (Frontline Rainforest Defense)",
  },
];

// Update with PADIC-Africa's exact institutional account numbers when ready
const BANK_ACCOUNTS = [
  {
    id: "ngn-account",
    badge: "NGN • Local Nigeria Transfer",
    bank: "First Bank of Nigeria / Zenith Bank",
    accountName: "PANACEA FOR DEV & INFRA CHALLENGES FOR AFRICA INITIATIVE",
    accountDetail: "Contact padicafrica198@gmail.com for NGN account number",
    copyValue: RECIPIENT_EMAIL,
    copyLabel: "Copy Email",
  },
  {
    id: "usd-account",
    badge: "USD / EUR • International Wire & Wise",
    bank: "Dedicated Non-Profit Domiciliary Account",
    accountName: "PANACEA FOR DEV & INFRA CHALLENGES FOR AFRICA INITIATIVE",
    accountDetail: "Contact padicafrica198@gmail.com for SWIFT / IBAN wire details",
    copyValue: RECIPIENT_EMAIL,
    copyLabel: "Copy Email",
  },
];

export default function Donate() {
  const flutterwaveKey = (import.meta.env.VITE_FLUTTERWAVE_PUBLIC_KEY || "").trim();
  const hostedCheckoutUrl = (import.meta.env.VITE_DONATION_CHECKOUT_URL || "").trim();
  const hasFlutterwave =
    Boolean(flutterwaveKey) &&
    !flutterwaveKey.startsWith("your_") &&
    !flutterwaveKey.includes("YOUR_");
  const hasHostedLink = Boolean(hostedCheckoutUrl);
  const hasOnlineCheckout = hasFlutterwave || hasHostedLink;

  // Default to instant online checkout when configured; otherwise default to live Direct Bank Transfer
  const [activeTab, setActiveTab] = useState(hasOnlineCheckout ? "online" : "transfer");
  const [currencyCode, setCurrencyCode] = useState("NGN");
  const [amount, setAmount] = useState(CURRENCIES.NGN.defaultAmount);
  const [customAmount, setCustomAmount] = useState("");
  const [cause, setCause] = useState(IMPACT_CAUSES[0].value);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [transferRef, setTransferRef] = useState("");
  const [senderBank, setSenderBank] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(null);
  const [copiedId, setCopiedId] = useState("");

  const activeCurrency = CURRENCIES[currencyCode];
  const effectiveAmount = customAmount ? parseFloat(customAmount) : amount;

  const labelStyle = {
    display: "block",
    fontFamily: "'Roboto', sans-serif",
    fontSize: "0.86rem",
    fontWeight: 600,
    color: "#1a1a1a",
    marginBottom: "6px",
  };

  const handleCurrencyChange = (nextCode) => {
    setCurrencyCode(nextCode);
    setAmount(CURRENCIES[nextCode].defaultAmount);
    setCustomAmount("");
    setErrorMessage("");
  };

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(""), 2200);
    } catch {
      setCopiedId("");
    }
  };

  const validateCommon = () => {
    setErrorMessage("");
    if (!effectiveAmount || Number.isNaN(effectiveAmount) || effectiveAmount < activeCurrency.min) {
      setErrorMessage(
        `Minimum donation amount is ${activeCurrency.symbol}${activeCurrency.min.toLocaleString()}.`
      );
      return false;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage("Please enter a valid email address for your donation receipt.");
      return false;
    }
    return true;
  };

  const handleOnlinePayment = (e) => {
    e.preventDefault();
    if (!validateCommon()) return;

    // Option B: Hosted checkout link (e.g. Selar or Flutterwave Payment Link)
    if (!hasFlutterwave && hasHostedLink) {
      window.open(hostedCheckoutUrl, "_blank", "noopener,noreferrer");
      return;
    }

    // Option A: Flutterwave Inline v3 (Google Pay, Apple Pay, Cards, Bank Transfer, USSD)
    if (!hasFlutterwave) {
      setErrorMessage(
        "Online Card / Google Pay checkout is awaiting your Flutterwave key or Selar link in .env. You can complete your donation right now using the Direct Bank / Wire Transfer tab."
      );
      return;
    }

    if (typeof window.FlutterwaveCheckout !== "function") {
      setErrorMessage(
        "Flutterwave checkout is currently loading or unreachable. Please check your connection or use Direct Bank / Wire Transfer."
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
        meta: {
          designated_cause: cause,
        },
        customizations: {
          title: "PADIC-Africa",
          description: cause,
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
            donor: fullName.trim() || "Supporter",
            email: email.trim(),
            cause,
          });
          // Notify secretariat via EmailJS in background
          try {
            await sendDonationConfirmation({
              name: fullName,
              email,
              currency: activeCurrency.code,
              amount: effectiveAmount,
              cause,
              paymentMethod: "Flutterwave (Card / Google Pay / Apple Pay)",
              reference: refId,
            });
          } catch {
            // Non-blocking notification
          }
        },
        onclose: () => {
          setIsProcessing(false);
        },
      });
    } catch (err) {
      setIsProcessing(false);
      setErrorMessage(err?.message || "Unable to open checkout right now. Please try Bank Transfer.");
    }
  };

  const handleBankTransferConfirm = async (e) => {
    e.preventDefault();
    if (!validateCommon()) return;

    setIsProcessing(true);
    try {
      await sendDonationConfirmation({
        name: fullName,
        email,
        currency: activeCurrency.code,
        amount: effectiveAmount,
        cause,
        paymentMethod: "Direct Bank / International Wire Transfer",
        reference: transferRef,
        bankOrChannel: senderBank,
      });

      setPaymentSuccess({
        mode: "transfer",
        reference: transferRef.trim() || "Sent to Secretariat",
        currencySymbol: activeCurrency.symbol,
        currencyCode: activeCurrency.code,
        amount: effectiveAmount,
        donor: fullName.trim() || "Supporter",
        email: email.trim(),
        cause,
      });
      setTransferRef("");
      setSenderBank("");
    } catch (err) {
      setErrorMessage(
        err?.message || "Could not send transfer confirmation right now. Please email us directly."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-white">
      {/* 1. Unified Sub-Page Banner */}
      <BannerInner
        titleTop="SUPPORT FRONTLINE"
        titleAccent="RAINFOREST PROTECTION"
        bgImage="/assets/images/landscapes/afi-mountain-forest.jpg"
      />

      {/* 2. Main Unified Split Donation Console */}
      <section
        style={{
          backgroundColor: "#f7faf6",
          paddingTop: "clamp(3.5rem, 6vw, 5rem)",
          paddingBottom: "clamp(4rem, 7vw, 6rem)",
        }}
      >
        <div className="container" style={{ maxWidth: "1120px" }}>
          {/* Centered Header */}
          <div className="text-center mx-auto mb-5" style={{ maxWidth: "700px" }}>
            <h2
              className="fw-bold mb-3"
              style={{
                fontFamily: "'Roboto', sans-serif",
                color: "#000000",
                fontSize: "clamp(1.9rem, 3.4vw, 2.7rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              Power Direct Rainforest Conservation
            </h2>
            <p className="mb-0" style={{ color: "#4a554c", fontSize: "1.02rem", lineHeight: 1.65 }}>
              100% of every designated contribution equips community-elected Eco-Guards, funds
              native hardwood tree nurseries, and safeguards Cross River wildlife.
            </p>
          </div>

          {/* Unified Architectural Split Card */}
          <div
            className="row g-0 overflow-hidden bg-white"
            style={{
              borderRadius: "8px",
              border: "1px solid #e2ebe0",
              boxShadow: "0 22px 54px rgba(16, 38, 14, 0.08)",
            }}
          >
            {/* Left Column: Deep Rainforest Impact & Governance Sidebar */}
            <div
              className="col-lg-5 text-white d-flex flex-column justify-content-between"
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
                    fontSize: "clamp(1.45rem, 2.2vw, 1.75rem)",
                    lineHeight: 1.25,
                  }}
                >
                  Where Your Gift Goes
                </h3>
                <p
                  className="mb-4"
                  style={{
                    color: "rgba(255, 255, 255, 0.78)",
                    fontSize: "0.94rem",
                    lineHeight: 1.65,
                  }}
                >
                  Every contribution directly funds measurable field protection across 80,000+
                  hectares of primary rainforest in Cross River State.
                </p>

                <div className="d-flex flex-column gap-3 mb-4">
                  {[
                    {
                      icon: "lucide:shield-check",
                      title: "Community Eco-Guard Patrols",
                      text: "Equips indigenous rangers with boots, GPS trackers, and snare-clearing gear.",
                    },
                    {
                      icon: "lucide:sprout",
                      title: "Native Hardwood Nurseries",
                      text: "Cultivates 25,000+ indigenous seedlings including ebony, bush mango, and mahogany.",
                    },
                    {
                      icon: "lucide:users",
                      title: "Zero-Deforestation Livelihoods",
                      text: "Supports women’s cassava cooperatives and buffer-zone honey apiaries.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="d-flex align-items-start gap-3">
                      <span
                        className="d-inline-flex align-items-center justify-content-center flex-shrink-0"
                        style={{
                          width: "38px",
                          height: "38px",
                          borderRadius: "6px",
                          backgroundColor: "rgba(108, 161, 33, 0.22)",
                          border: "1px solid rgba(108, 161, 33, 0.45)",
                          color: "#b8ec70",
                        }}
                      >
                        <iconify-icon icon={item.icon} className="fs-6"></iconify-icon>
                      </span>
                      <div>
                        <div className="fw-semibold text-white" style={{ fontSize: "0.94rem" }}>
                          {item.title}
                        </div>
                        <div
                          style={{
                            color: "rgba(255, 255, 255, 0.72)",
                            fontSize: "0.86rem",
                            lineHeight: 1.5,
                          }}
                        >
                          {item.text}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Supported Payment Channels Pill Badges */}
                <div className="pt-3" style={{ borderTop: "1px solid rgba(255, 255, 255, 0.14)" }}>
                  <div
                    className="mb-2 fw-semibold"
                    style={{ color: "rgba(255, 255, 255, 0.72)", fontSize: "0.8rem" }}
                  >
                    Supported Ways to Give
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    {["Google Pay", "Apple Pay", "Visa / Mastercard", "Bank Transfer", "Intl. Wire"].map(
                      (method) => (
                        <span
                          key={method}
                          style={{
                            backgroundColor: "rgba(255, 255, 255, 0.1)",
                            border: "1px solid rgba(255, 255, 255, 0.16)",
                            color: "#ffffff",
                            fontSize: "0.78rem",
                            fontWeight: 500,
                            padding: "4px 10px",
                            borderRadius: "4px",
                          }}
                        >
                          {method}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Governance & Inquiries */}
              <div
                className="mt-4 pt-4"
                style={{ borderTop: "1px solid rgba(255, 255, 255, 0.14)" }}
              >
                <div
                  className="mb-2"
                  style={{ color: "rgba(255, 255, 255, 0.76)", fontSize: "0.84rem" }}
                >
                  Registered Non-Profit: <strong className="text-white">CAC/IT/NO 18919</strong>{" "}
                  &bull; SCUML Certified
                </div>
                <div style={{ color: "rgba(255, 255, 255, 0.76)", fontSize: "0.84rem" }}>
                  Grant &amp; Wire Inquiries:{" "}
                  <a
                    href={`mailto:${RECIPIENT_EMAIL}`}
                    className="fw-semibold text-decoration-none"
                    style={{ color: "#b8ec70" }}
                  >
                    {RECIPIENT_EMAIL}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Pure White Interactive Donation Console */}
            <div
              className="col-lg-7 bg-white"
              style={{ padding: "clamp(1.75rem, 4vw, 3rem)" }}
            >
              {paymentSuccess ? (
                <div className="text-center py-4 px-2">
                  <div
                    className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 text-white"
                    style={{ width: "64px", height: "64px", backgroundColor: "#6CA121" }}
                  >
                    <iconify-icon icon="lucide:check" className="fs-2"></iconify-icon>
                  </div>
                  <h3
                    className="fw-bold mb-2"
                    style={{ fontFamily: "'Roboto', sans-serif", color: "#000000" }}
                  >
                    Thank You for Supporting Cross River Rainforests
                  </h3>
                  <p className="mb-4 mx-auto" style={{ color: "#4a554c", maxWidth: "480px", fontSize: "0.96rem" }}>
                    {paymentSuccess.mode === "online" ? (
                      <>
                        Your donation of{" "}
                        <strong>
                          {paymentSuccess.currencySymbol}
                          {paymentSuccess.amount.toLocaleString()} ({paymentSuccess.currencyCode})
                        </strong>{" "}
                        has been received.
                      </>
                    ) : (
                      <>
                        Your transfer notice of{" "}
                        <strong>
                          {paymentSuccess.currencySymbol}
                          {paymentSuccess.amount.toLocaleString()} ({paymentSuccess.currencyCode})
                        </strong>{" "}
                        has been emailed to <strong>{RECIPIENT_EMAIL}</strong>. Our secretariat will
                        verify and email your official receipt to{" "}
                        <strong>{paymentSuccess.email}</strong>.
                      </>
                    )}
                  </p>

                  <div
                    className="p-3 text-start mx-auto mb-4"
                    style={{
                      maxWidth: "460px",
                      backgroundColor: "#f7faf6",
                      border: "1px solid #dce5d9",
                      borderRadius: "6px",
                      fontSize: "0.88rem",
                      color: "#2c2c2c",
                    }}
                  >
                    <div className="mb-1">
                      <strong>Reference:</strong> {paymentSuccess.reference}
                    </div>
                    <div className="mb-1">
                      <strong>Donor Email:</strong> {paymentSuccess.email}
                    </div>
                    <div>
                      <strong>Designated Impact:</strong> {paymentSuccess.cause}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPaymentSuccess(null)}
                    className="btn fw-semibold text-white d-inline-flex align-items-center gap-2"
                    style={{
                      backgroundColor: "#6CA121",
                      border: "none",
                      borderRadius: "6rem",
                      padding: "0.8rem 2rem",
                      fontFamily: "'Roboto', sans-serif",
                      fontSize: "0.95rem",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5b891c")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6CA121")}
                  >
                    <span>Make Another Donation</span>
                    <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                  </button>
                </div>
              ) : (
                <>
                  {/* Payment Method Switcher Tabs */}
                  <div
                    className="d-grid gap-2 mb-4 p-1"
                    style={{
                      gridTemplateColumns: "1fr 1fr",
                      backgroundColor: "#eef3ec",
                      borderRadius: "6px",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("transfer");
                        setErrorMessage("");
                      }}
                      className="btn fw-semibold py-2 px-3 d-flex align-items-center justify-content-center gap-2"
                      style={{
                        backgroundColor: activeTab === "transfer" ? "#6CA121" : "transparent",
                        color: activeTab === "transfer" ? "#ffffff" : "#1a1a1a",
                        border: "none",
                        borderRadius: "5px",
                        fontSize: "0.88rem",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <iconify-icon icon="lucide:landmark" className="fs-6"></iconify-icon>
                      <span>Bank / Wire Transfer</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("online");
                        setErrorMessage("");
                      }}
                      className="btn fw-semibold py-2 px-3 d-flex align-items-center justify-content-center gap-2"
                      style={{
                        backgroundColor: activeTab === "online" ? "#6CA121" : "transparent",
                        color: activeTab === "online" ? "#ffffff" : "#1a1a1a",
                        border: "none",
                        borderRadius: "5px",
                        fontSize: "0.88rem",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <iconify-icon icon="lucide:credit-card" className="fs-6"></iconify-icon>
                      <span>Card / Google Pay</span>
                    </button>
                  </div>

                  {/* Step 1: Currency + Amount Selection */}
                  <div className="mb-4">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                      <label style={{ ...labelStyle, marginBottom: 0 }}>
                        1. Choose Currency &amp; Amount
                      </label>
                      <div className="d-inline-flex gap-1">
                        {Object.keys(CURRENCIES).map((code) => {
                          const selected = currencyCode === code;
                          return (
                            <button
                              key={code}
                              type="button"
                              onClick={() => handleCurrencyChange(code)}
                              className="btn btn-sm fw-semibold"
                              style={{
                                backgroundColor: selected ? "#6CA121" : "#f1f5f0",
                                color: selected ? "#ffffff" : "#1a1a1a",
                                border: "none",
                                borderRadius: "4px",
                                padding: "4px 12px",
                                fontSize: "0.8rem",
                              }}
                            >
                              {CURRENCIES[code].symbol} {code}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Preset Amount Grid */}
                    <div className="row g-2 mb-3">
                      {activeCurrency.presets.map((preset) => {
                        const isSelected = !customAmount && amount === preset.value;
                        return (
                          <div key={preset.value} className="col-6 col-sm-4">
                            <button
                              type="button"
                              onClick={() => {
                                setAmount(preset.value);
                                setCustomAmount("");
                                setErrorMessage("");
                              }}
                              className="w-100 p-2 p-sm-3 text-start h-100"
                              style={{
                                borderRadius: "6px",
                                backgroundColor: isSelected ? "#eef3ec" : "#ffffff",
                                border: isSelected
                                  ? "2px solid #6CA121"
                                  : "1.5px solid #dce5d9",
                                cursor: "pointer",
                                transition: "all 0.15s ease",
                              }}
                            >
                              <span
                                className="d-block fw-bold"
                                style={{
                                  color: isSelected ? "#5b891c" : "#000000",
                                  fontSize: "1.02rem",
                                }}
                              >
                                {preset.label}
                              </span>
                              <small
                                className="d-block mt-1"
                                style={{ color: "#5c685e", fontSize: "0.76rem", lineHeight: 1.3 }}
                              >
                                {preset.desc}
                              </small>
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {/* Custom Amount Input */}
                    <div className="input-group">
                      <span
                        className="input-group-text fw-bold"
                        style={{
                          backgroundColor: "#eef3ec",
                          border: "1.5px solid #d8e2d5",
                          borderRight: "none",
                          borderRadius: "6px 0 0 6px",
                          color: "#000000",
                        }}
                      >
                        {activeCurrency.symbol}
                      </span>
                      <input
                        type="number"
                        min={activeCurrency.min}
                        className="form-control padic-contact-input"
                        style={{ borderRadius: "0 6px 6px 0" }}
                        placeholder={`Or enter custom ${activeCurrency.code} amount (min ${activeCurrency.symbol}${activeCurrency.min.toLocaleString()})`}
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setErrorMessage("");
                        }}
                      />
                    </div>
                  </div>

                  {/* Step 2: Designated Impact Area */}
                  <div className="mb-4">
                    <label htmlFor="donate-cause" style={labelStyle}>
                      2. Designate Impact Area
                    </label>
                    <select
                      id="donate-cause"
                      className="form-select padic-contact-input"
                      value={cause}
                      onChange={(e) => setCause(e.target.value)}
                    >
                      {IMPACT_CAUSES.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* TAB A: Direct Bank / International Wire Transfer (Live Today via EmailJS) */}
                  {activeTab === "transfer" && (
                    <form onSubmit={handleBankTransferConfirm} noValidate>
                      <div className="mb-4">
                        <label style={labelStyle}>3. Institutional Transfer Channels (0% Fees)</label>
                        <div className="d-flex flex-column gap-2">
                          {BANK_ACCOUNTS.map((acct) => (
                            <div
                              key={acct.id}
                              className="p-3 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2"
                              style={{
                                backgroundColor: "#f7faf6",
                                border: "1.5px solid #dce5d9",
                                borderRadius: "6px",
                              }}
                            >
                              <div style={{ fontSize: "0.84rem", lineHeight: 1.5 }}>
                                <div className="fw-bold" style={{ color: "#6CA121", fontSize: "0.78rem" }}>
                                  {acct.badge}
                                </div>
                                <div className="fw-bold" style={{ color: "#000000" }}>
                                  {acct.bank}
                                </div>
                                <div style={{ color: "#3a3a3a" }}>{acct.accountName}</div>
                                <div style={{ color: "#5c685e", fontSize: "0.8rem" }}>
                                  {acct.accountDetail}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleCopy(acct.id, acct.copyValue)}
                                className="btn btn-sm fw-semibold text-white flex-shrink-0"
                                style={{
                                  backgroundColor: copiedId === acct.id ? "#10260e" : "#6CA121",
                                  border: "none",
                                  borderRadius: "4px",
                                  padding: "6px 12px",
                                  fontSize: "0.78rem",
                                }}
                              >
                                {copiedId === acct.id ? "Copied!" : acct.copyLabel}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Donor Receipt Details */}
                      <div className="mb-4">
                        <label style={labelStyle}>4. Confirm Your Transfer / Request Account Details</label>
                        <div className="row g-3">
                          <div className="col-sm-6">
                            <input
                              type="text"
                              className="form-control padic-contact-input"
                              placeholder="Your Full Name (optional)"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                            />
                          </div>
                          <div className="col-sm-6">
                            <input
                              type="email"
                              required
                              className="form-control padic-contact-input"
                              placeholder="Email Address (for receipt) *"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                            />
                          </div>
                          <div className="col-sm-6">
                            <input
                              type="text"
                              className="form-control padic-contact-input"
                              placeholder="Sender Bank / Wise / App (optional)"
                              value={senderBank}
                              onChange={(e) => setSenderBank(e.target.value)}
                            />
                          </div>
                          <div className="col-sm-6">
                            <input
                              type="text"
                              className="form-control padic-contact-input"
                              placeholder="Transfer Reference (if already sent)"
                              value={transferRef}
                              onChange={(e) => setTransferRef(e.target.value)}
                            />
                          </div>
                        </div>
                      </div>

                      {errorMessage && (
                        <div
                          className="alert alert-danger py-2 px-3 mb-3"
                          role="alert"
                          style={{ borderRadius: "6px", fontSize: "0.88rem" }}
                        >
                          {errorMessage}
                        </div>
                      )}

                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                        <button
                          type="submit"
                          disabled={isProcessing}
                          className="btn fw-semibold text-white d-inline-flex align-items-center gap-2"
                          style={{
                            backgroundColor: "#6CA121",
                            border: "none",
                            borderRadius: "6rem",
                            padding: "0.85rem 2rem",
                            fontFamily: "'Roboto', sans-serif",
                            fontSize: "0.95rem",
                            opacity: isProcessing ? 0.8 : 1,
                          }}
                          onMouseEnter={(e) => {
                            if (!isProcessing) e.currentTarget.style.backgroundColor = "#5b891c";
                          }}
                          onMouseLeave={(e) => {
                            if (!isProcessing) e.currentTarget.style.backgroundColor = "#6CA121";
                          }}
                        >
                          {isProcessing ? (
                            <>
                              <span className="spinner-border spinner-border-sm" role="status"></span>
                              <span>Sending Confirmation...</span>
                            </>
                          ) : (
                            <>
                              <span>
                                Notify Secretariat ({activeCurrency.symbol}
                                {(effectiveAmount || 0).toLocaleString()})
                              </span>
                              <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                            </>
                          )}
                        </button>

                        <Link
                          to="/contact"
                          className="text-decoration-none fw-semibold"
                          style={{ color: "#6CA121", fontSize: "0.86rem" }}
                        >
                          Need grant wire instructions?
                        </Link>
                      </div>
                    </form>
                  )}

                  {/* TAB B: Online Card / Google Pay / Apple Pay (Flutterwave or Hosted Link) */}
                  {activeTab === "online" && (
                    <form onSubmit={handleOnlinePayment} noValidate>
                      <div className="mb-4">
                        <label style={labelStyle}>3. Donor Details</label>
                        <div className="row g-3">
                          <div className="col-sm-6">
                            <input
                              type="text"
                              className="form-control padic-contact-input"
                              placeholder="Your Full Name (optional)"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                            />
                          </div>
                          <div className="col-sm-6">
                            <input
                              type="email"
                              required
                              className="form-control padic-contact-input"
                              placeholder="Email Address (for receipt) *"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                            />
                          </div>
                        </div>
                      </div>

                      {!hasOnlineCheckout && (
                        <div
                          className="p-3 mb-4 d-flex flex-column gap-2"
                          style={{
                            backgroundColor: "#f7faf6",
                            border: "1.5px solid #dce5d9",
                            borderRadius: "6px",
                            fontSize: "0.88rem",
                            color: "#2c2c2c",
                          }}
                        >
                          <div className="fw-semibold" style={{ color: "#000000" }}>
                            Card &amp; Google Pay Gateway Ready to Activate
                          </div>
                          <div>
                            Add your <strong>Flutterwave Public Key</strong> (for Google Pay, Apple
                            Pay &amp; Cards) or a <strong>Selar checkout link</strong> in{" "}
                            <code>.env</code> to enable instant online checkout here. In the
                            meantime, donors can give immediately with zero fees via Direct Bank /
                            Wire Transfer.
                          </div>
                          <div>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveTab("transfer");
                                setErrorMessage("");
                              }}
                              className="btn btn-sm fw-semibold text-white"
                              style={{
                                backgroundColor: "#6CA121",
                                border: "none",
                                borderRadius: "4px",
                                padding: "5px 14px",
                                fontSize: "0.82rem",
                              }}
                            >
                              Switch to Direct Bank / Wire Transfer
                            </button>
                          </div>
                        </div>
                      )}

                      {errorMessage && (
                        <div
                          className="alert alert-danger py-2 px-3 mb-3"
                          role="alert"
                          style={{ borderRadius: "6px", fontSize: "0.88rem" }}
                        >
                          {errorMessage}
                        </div>
                      )}

                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                        <button
                          type="submit"
                          disabled={isProcessing}
                          className="btn fw-semibold text-white d-inline-flex align-items-center gap-2"
                          style={{
                            backgroundColor: "#6CA121",
                            border: "none",
                            borderRadius: "6rem",
                            padding: "0.85rem 2.1rem",
                            fontFamily: "'Roboto', sans-serif",
                            fontSize: "0.95rem",
                            opacity: isProcessing ? 0.8 : 1,
                          }}
                          onMouseEnter={(e) => {
                            if (!isProcessing) e.currentTarget.style.backgroundColor = "#5b891c";
                          }}
                          onMouseLeave={(e) => {
                            if (!isProcessing) e.currentTarget.style.backgroundColor = "#6CA121";
                          }}
                        >
                          {isProcessing ? (
                            <>
                              <span className="spinner-border spinner-border-sm" role="status"></span>
                              <span>Opening Checkout...</span>
                            </>
                          ) : (
                            <>
                              <span>
                                Donate {activeCurrency.symbol}
                                {(effectiveAmount || 0).toLocaleString()} Now
                              </span>
                              <iconify-icon icon="lucide:arrow-right" className="fs-6"></iconify-icon>
                            </>
                          )}
                        </button>

                        <span
                          className="d-inline-flex align-items-center gap-1"
                          style={{ color: "#5c685e", fontSize: "0.82rem" }}
                        >
                          <iconify-icon
                            icon="lucide:shield-check"
                            style={{ color: "#6CA121", fontSize: "1rem" }}
                          ></iconify-icon>
                          <span>Google Pay &bull; Apple Pay &bull; Card &bull; Transfer</span>
                        </span>
                      </div>
                    </form>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
