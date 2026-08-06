import type { NextApiRequest, NextApiResponse } from "next";
import {
  PAYMENT_COOKIE,
  getPaymentDetailsFromEnv,
  isValidSessionToken,
  parseCookies,
} from "../../../lib/paymentAuth";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const cookies = parseCookies(req);
  const token = cookies[PAYMENT_COOKIE];

  if (!isValidSessionToken(token)) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  return res.status(200).json(getPaymentDetailsFromEnv());
}
