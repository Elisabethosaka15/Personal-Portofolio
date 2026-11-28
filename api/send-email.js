const EMAILJS_SEND_URL = "https://api.emailjs.com/api/v1.0/email/send";

module.exports = async function handler(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ error: "Method not allowed." });
    }

    const origin = req.headers.origin;
    const host = req.headers.host;
    let originHost;

    try {
        originHost = new URL(origin).host;
    } catch {
        return res.status(403).json({ error: "Request origin is not allowed." });
    }

    if (!host || originHost !== host) {
        return res.status(403).json({ error: "Request origin is not allowed." });
    }

    const {
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        EMAILJS_PUBLIC_KEY,
        EMAILJS_PRIVATE_KEY
    } = process.env;

    if (
        !EMAILJS_SERVICE_ID ||
        !EMAILJS_TEMPLATE_ID ||
        !EMAILJS_PUBLIC_KEY ||
        !EMAILJS_PRIVATE_KEY
    ) {
        console.error("EmailJS environment variables are not configured.");
        return res.status(503).json({ error: "Email service is not configured." });
    }

    const { name, email, message } = req.body || {};
    const normalizedName = typeof name === "string" ? name.trim() : "";
    const normalizedEmail = typeof email === "string" ? email.trim() : "";
    const normalizedMessage = typeof message === "string" ? message.trim() : "";

    if (
        !normalizedName ||
        normalizedName.length > 120 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) ||
        normalizedEmail.length > 254 ||
        !normalizedMessage ||
        normalizedMessage.length > 5000
    ) {
        return res.status(400).json({ error: "Please provide valid form details." });
    }

    try {
        const emailResponse = await fetch(EMAILJS_SEND_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                service_id: EMAILJS_SERVICE_ID,
                template_id: EMAILJS_TEMPLATE_ID,
                user_id: EMAILJS_PUBLIC_KEY,
                accessToken: EMAILJS_PRIVATE_KEY,
                template_params: {
                    name: normalizedName,
                    email: normalizedEmail,
                    message: normalizedMessage
                }
            })
        });

        if (!emailResponse.ok) {
            const providerError = await emailResponse.text();
            console.error(
                "EmailJS rejected the request:",
                emailResponse.status,
                providerError
            );
            return res.status(502).json({ error: "Email provider rejected the request." });
        }

        return res.status(200).json({ message: "Email sent." });
    } catch (error) {
        console.error("EmailJS request failed:", error);
        return res.status(502).json({ error: "Unable to contact the email provider." });
    }
};
