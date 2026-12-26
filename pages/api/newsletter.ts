import type { NextApiRequest, NextApiResponse } from "next";
import { CONSENT_TEXT } from "../../lib/newsletter";
import { PAGES, SITE_URL } from "../../lib/site";

// Newsletter sign-up through Brevo. Off until all three settings exist.
// Brevo first sends a confirmation email; the address joins the list only after the click in it.
function getSettings() {
  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);
  const templateId = Number(process.env.BREVO_CONFIRM_TEMPLATE_ID);
  return apiKey && listId && templateId ? { apiKey, listId, templateId } : null;
}

function isSameSite(req: NextApiRequest) {
  try {
    return new URL(req.headers.origin || "").host === req.headers.host;
  } catch {
    return false;
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const settings = getSettings();

  if (req.method === "GET") {
    return res.status(200).json({ enabled: Boolean(settings) });
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!settings) {
    return res.status(503).json({ error: "The newsletter is not available yet." });
  }
  if (!isSameSite(req)) {
    return res.status(403).json({ error: "Please sign up on the website." });
  }

  const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }
  if (req.body.consent !== true) {
    return res.status(400).json({ error: "Please tick the box to agree first." });
  }
  // People never see this field, so only an automated form filler fills it in.
  if (req.body.website) {
    return res.status(200).json({ ok: true });
  }
  const page = Object.keys(PAGES).find((path) => path === req.body.page);

  try {
    const response = await fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
      method: "POST",
      headers: { "api-key": settings.apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        // What this person agreed to, when and on which page. README.md names the fields to create in Brevo.
        attributes: {
          CONSENT_TEXT,
          CONSENT_DATE: new Date().toISOString().slice(0, 10),
          ...(page && { CONSENT_PAGE: page }),
        },
        includeListIds: [settings.listId],
        templateId: settings.templateId,
        redirectionUrl: `${SITE_URL}/subscribed`,
      }),
    });
    if (!response.ok) throw new Error(`Brevo answered ${response.status}`);
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Newsletter sign-up failed:", error instanceof Error ? error.message : error);
    return res.status(502).json({ error: "Sign-up did not work. Please try again later." });
  }
}
