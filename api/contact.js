import { email } from "../src/profile.js";

const site = "https://sumit-yadav-universe.vercel.app";
const emailPattern = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/;
const invalidHeader = /[\r\n\u2028\u2029]/;

// Only a single, fixed recipient. Never forward extra fields or mail options.
function submission(body) {
  const clean = value => typeof value === "string" ? value.trim() : "";
  const name = clean(body?.name);
  const from = clean(body?.email);
  const message = clean(body?.message);
  if (body?.website || !name || !message || name.length > 90 || from.length > 254 ||
      message.length > 1500 || invalidHeader.test(name) || !emailPattern.test(from)) {
    return null;
  }
  return {
    name, email: from, message,
    _subject: "Portfolio enquiry from " + name,
    _url: site + "/",
    _template: "table",
  };
}

export default async function contact(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const reply = (status, code) => res.status(status).json({ code });
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(405, "method");
  }
  if (req.headers.origin !== site) return reply(403, "origin");
  if (req.headers["content-type"]?.split(";")[0].trim() !== "application/json") {
    return reply(415, "format");
  }
  if (Number(req.headers["content-length"]) > 16000) return reply(413, "size");
  let payload;
  try {
    payload = submission(req.body);
  } catch {
    return reply(400, "invalid");
  }
  if (!payload) return reply(400, "invalid");

  try {
    const response = await fetch("https://formsubmit.co/ajax/" + email, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: site,
        Referer: site + "/",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    });
    if (response.status === 429) return reply(429, "limited");
    if (!response.ok) return reply(502, "provider");
    const result = await response.json();
    // The initial setup email is not a successful message delivery.
    if (/activat|verif|confirm your|check your (inbox|email)/i.test(result.message)) {
      return reply(503, "activation");
    }
    if (result.success !== true && result.success !== "true") return reply(502, "rejected");
    return reply(200, "accepted");
  } catch (error) {
    if (error.name === "TimeoutError") return reply(504, "timeout");
    return reply(502, "unavailable");
  }
}
