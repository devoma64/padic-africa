import emailjs from "@emailjs/browser";

export const RECIPIENT_EMAIL = "padicafrica198@gmail.com";

const getConfig = () => ({
  serviceId: (import.meta.env.VITE_EMAILJS_SERVICE_ID || "").trim(),
  templateId: (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "").trim(),
  newsletterTemplateId: (
    import.meta.env.VITE_EMAILJS_NEWSLETTER_TEMPLATE_ID ||
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID ||
    ""
  ).trim(),
  publicKey: (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "").trim(),
});

const isPlaceholder = (value) =>
  !value || value.startsWith("your_") || value.includes("YOUR_");

export function isMailServiceConfigured() {
  const { serviceId, templateId, publicKey } = getConfig();
  return (
    !isPlaceholder(serviceId) &&
    !isPlaceholder(templateId) &&
    !isPlaceholder(publicKey)
  );
}

export function buildMailtoFallback({
  name = "",
  email = "",
  inquiryType = "General Inquiry",
  organization = "",
  phone = "",
  message = "",
}) {
  const subject = encodeURIComponent(`[PADIC-Africa] ${inquiryType} - ${name || "Website Inquiry"}`);
  const bodyLines = [
    `Name: ${name}`,
    `Email: ${email}`,
    organization ? `Organization: ${organization}` : null,
    phone ? `Phone: ${phone}` : null,
    `Subject: ${inquiryType}`,
    "",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;
}

/**
 * Send a contact form inquiry via EmailJS to padicafrica198@gmail.com
 */
export async function sendContactEmail({
  name,
  email,
  phone = "",
  organization = "",
  inquiryType = "General Inquiry",
  message,
}) {
  const trimmedName = (name || "").trim();
  const trimmedEmail = (email || "").trim();
  const trimmedMessage = (message || "").trim();

  if (!trimmedName || !trimmedEmail || !trimmedMessage) {
    throw new Error("Please fill in your full name, email address, and message.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    throw new Error("Please enter a valid email address.");
  }

  const { serviceId, templateId, publicKey } = getConfig();
  if (!isMailServiceConfigured()) {
    throw new Error(
      "Mail service is not configured yet. Please add your EmailJS Service ID, Template ID, and Public Key in the .env file."
    );
  }

  const templateParams = {
    to_email: RECIPIENT_EMAIL,
    to_name: "PADIC-Africa Secretariat",
    from_name: trimmedName,
    name: trimmedName,
    from_email: trimmedEmail,
    email: trimmedEmail,
    reply_to: trimmedEmail,
    phone: phone.trim() || "Not provided",
    organization: organization.trim() || "Not provided",
    inquiry_type: inquiryType,
    subject: `[PADIC-Africa Contact] ${inquiryType}`,
    message: trimmedMessage,
    sent_at: new Date().toLocaleString("en-NG", {
      dateStyle: "medium",
      timeStyle: "short",
    }),
  };

  try {
    const response = await emailjs.send(serviceId, templateId, templateParams, {
      publicKey,
    });
    return {
      ok: true,
      status: response.status,
      text: response.text,
    };
  } catch (err) {
    const detail = err?.text || err?.message || "Unable to send your message right now.";
    throw new Error(`Email delivery failed: ${detail}`);
  }
}

/**
 * Send a newsletter subscription notification via EmailJS to padicafrica198@gmail.com
 */
export async function sendNewsletterSubscription({ firstName, lastName, email }) {
  const trimmedFirst = (firstName || "").trim();
  const trimmedLast = (lastName || "").trim();
  const trimmedEmail = (email || "").trim();

  if (!trimmedFirst || !trimmedLast || !trimmedEmail) {
    throw new Error("Please enter your first name, last name, and email address.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    throw new Error("Please enter a valid email address.");
  }

  const { serviceId, newsletterTemplateId, publicKey } = getConfig();
  if (!isMailServiceConfigured()) {
    throw new Error(
      "Newsletter mail service is not configured yet. Please add your EmailJS keys to the .env file."
    );
  }

  const fullName = `${trimmedFirst} ${trimmedLast}`.trim();
  const templateParams = {
    to_email: RECIPIENT_EMAIL,
    to_name: "PADIC-Africa Secretariat",
    from_name: fullName,
    name: fullName,
    from_email: trimmedEmail,
    email: trimmedEmail,
    reply_to: trimmedEmail,
    phone: "N/A",
    organization: "Newsletter Subscriber",
    inquiry_type: "Newsletter Subscription",
    subject: `[PADIC-Africa Newsletter] New Subscriber: ${fullName}`,
    message: `New community newsletter signup from the PADIC-Africa website.\n\nFirst Name: ${trimmedFirst}\nLast Name: ${trimmedLast}\nEmail: ${trimmedEmail}`,
    sent_at: new Date().toLocaleString("en-NG", {
      dateStyle: "medium",
      timeStyle: "short",
    }),
  };

  try {
    const response = await emailjs.send(
      serviceId,
      newsletterTemplateId,
      templateParams,
      { publicKey }
    );
    return {
      ok: true,
      status: response.status,
      text: response.text,
    };
  } catch (err) {
    const detail = err?.text || err?.message || "Unable to complete subscription right now.";
    throw new Error(`Subscription failed: ${detail}`);
  }
}

/**
 * Send a direct bank/wire transfer donation confirmation notice via EmailJS to padicafrica198@gmail.com
 */
export async function sendDonationConfirmation({
  name,
  email,
  currency = "NGN",
  amount,
  cause = "Where Most Needed",
  paymentMethod = "Direct Bank / Wire Transfer",
  reference = "",
  bankOrChannel = "",
  note = "",
}) {
  const trimmedEmail = (email || "").trim();
  const trimmedName = (name || "").trim() || "Anonymous Supporter";

  if (!trimmedEmail) {
    throw new Error("Please enter your email address so we can send your receipt.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    throw new Error("Please enter a valid email address.");
  }

  if (!amount || Number(amount) <= 0) {
    throw new Error("Please enter a valid donation amount.");
  }

  const { serviceId, templateId, publicKey } = getConfig();
  if (!isMailServiceConfigured()) {
    throw new Error(
      "Mail service is not configured yet. Please check your EmailJS settings in .env."
    );
  }

  const formattedAmount = `${currency} ${Number(amount).toLocaleString()}`;
  const messageBody = [
    `New donation confirmation submitted on PADIC-Africa website.`,
    ``,
    `Donor Name: ${trimmedName}`,
    `Donor Email: ${trimmedEmail}`,
    `Amount: ${formattedAmount}`,
    `Designated Impact: ${cause}`,
    `Payment Method: ${paymentMethod}`,
    `Transfer / Payment Reference: ${reference.trim() || "Not provided"}`,
    `Sender Bank / Channel: ${bankOrChannel.trim() || "Not provided"}`,
    note.trim() ? `Donor Note: ${note.trim()}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const templateParams = {
    to_email: RECIPIENT_EMAIL,
    to_name: "PADIC-Africa Secretariat",
    from_name: trimmedName,
    name: trimmedName,
    from_email: trimmedEmail,
    email: trimmedEmail,
    reply_to: trimmedEmail,
    phone: "N/A",
    organization: paymentMethod,
    inquiry_type: `Donation Confirmation (${formattedAmount})`,
    subject: `[PADIC-Africa Donation] ${formattedAmount} — ${cause}`,
    message: messageBody,
    sent_at: new Date().toLocaleString("en-NG", {
      dateStyle: "medium",
      timeStyle: "short",
    }),
  };

  try {
    const response = await emailjs.send(serviceId, templateId, templateParams, {
      publicKey,
    });
    return {
      ok: true,
      status: response.status,
      text: response.text,
    };
  } catch (err) {
    const detail = err?.text || err?.message || "Unable to send donation confirmation right now.";
    throw new Error(`Confirmation email failed: ${detail}`);
  }
}
