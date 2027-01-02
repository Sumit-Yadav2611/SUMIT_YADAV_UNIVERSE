import { email } from "./profile.js";

export function draftLinks({ name, from, message }) {
  const author = name.trim().replace(/[\r\n]+/g, " ");
  const subject = author ? "Portfolio enquiry from " + author : "Portfolio enquiry";
  const signature = [author, from.trim()].filter(Boolean).join("\n");
  const body = [message.trim(), signature].filter(Boolean).join("\n\n");

  // Both services accept a body and recipient, but use different subject fields.
  const gmail = new URL("https://mail.google.com/mail/");
  gmail.search = new URLSearchParams({ view: "cm", fs: "1", to: email, su: subject, body });
  const outlook = new URL("https://outlook.live.com/mail/0/deeplink/compose");
  outlook.search = new URLSearchParams({ to: email, subject, body });
  return { gmail: gmail.href, outlook: outlook.href, body };
}
