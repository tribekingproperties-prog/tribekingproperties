import emailjs from "@emailjs/nodejs";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const {
    name,
    email,
    phone,
    subject,
    message,
    smsMarketing,
    smsCustomerCare,
  } = req.body;

  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email address format." });
    }
  }

  if (!email && !phone && !name) {
    return res.status(400).json({
      message: "Please provide at least your name or contact information.",
    });
  }

  try {
    await emailjs.send(
      process.env.EMAILJS_SERVICE_ID,
      process.env.EMAILJS_CONTACT_TEMPLATE_ID,
      {
        from_name: name || "Not provided",
        from_email: email || "Not provided",
        from_phone: phone || "Not provided",
        subject: subject || "General Inquiry",
        message: message || "No message provided",
        sms_marketing: smsMarketing ? "Yes" : "No",
        sms_customer_care: smsCustomerCare ? "Yes" : "No",
        to_email: "contact@tribekingproperties.com",
      },
      {
        publicKey: process.env.EMAILJS_PUBLIC_KEY,
        privateKey: process.env.EMAILJS_PRIVATE_KEY,
      },
    );

    return res.status(200).json({ message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact form error:", error);
    return res.status(500).json({
      message: "Failed to send message. Please try again or call us directly.",
    });
  }
}
