import type { NextApiRequest, NextApiResponse } from "next";
import {
  buildAuthCookie,
  createSessionToken,
  safeEqual,
} from "../../../lib/paymentAuth";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const expectedPassword = process.env.PAYMENT_PASSWORD;
  if (!expectedPassword) {
    return res.status(500).json({
      error: "Payment password is not configured on the server.",
    });
  }

  const password =
    typeof req.body?.password === "string" ? req.body.password : "";

  if (!password || !safeEqual(password, expectedPassword)) {
    return res.status(401).json({ error: "Invalid password" });
  }

  const token = createSessionToken();
  res.setHeader("Set-Cookie", buildAuthCookie(token));
  return res.status(200).json({ ok: true });
}
