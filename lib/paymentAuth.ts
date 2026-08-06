import type { NextApiRequest } from "next";
import crypto from "crypto";

export const PAYMENT_COOKIE = "payment_auth";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

export type PaymentAccount = {
  label: string;
  country?: string;
  countryCode?: string;
  bank?: string;
  currency?: string;
  iban?: string;
  accountNumber?: string;
  routingNumber?: string;
  accountType?: string;
  swift?: string;
  notes?: string;
};

export type PaymentDetails = {
  recipientName: string;
  veem?: {
    label?: string;
    link?: string;
    email?: string;
  };
  accounts: PaymentAccount[];
  crypto?: {
    label?: string;
    link?: string;
  };
  notes?: string;
};

function getSessionSecret() {
  return (
    process.env.PAYMENT_SESSION_SECRET ||
    process.env.PAYMENT_PASSWORD ||
    "dev-payment-secret"
  );
}

export function safeEqual(a: string, b: string) {
  const left = crypto.createHash("sha256").update(a).digest();
  const right = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(left, right);
}

export function createSessionToken() {
  const issuedAt = Date.now().toString();
  const signature = crypto
    .createHmac("sha256", getSessionSecret())
    .update(issuedAt)
    .digest("hex");
  return `${issuedAt}.${signature}`;
}

export function isValidSessionToken(token?: string) {
  if (!token) return false;
  const [issuedAt, signature] = token.split(".");
  if (!issuedAt || !signature) return false;

  const ageMs = Date.now() - Number(issuedAt);
  if (!Number.isFinite(ageMs) || ageMs < 0 || ageMs > SESSION_TTL_SECONDS * 1000) {
    return false;
  }

  const expected = crypto
    .createHmac("sha256", getSessionSecret())
    .update(issuedAt)
    .digest("hex");

  return safeEqual(signature, expected);
}

export function parseCookies(req: NextApiRequest) {
  const header = req.headers.cookie || "";
  return Object.fromEntries(
    header
      .split(";")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const index = part.indexOf("=");
        if (index === -1) return [part, ""];
        return [
          part.slice(0, index),
          decodeURIComponent(part.slice(index + 1)),
        ];
      })
  );
}

export function buildAuthCookie(token: string, maxAge = SESSION_TTL_SECONDS) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${PAYMENT_COOKIE}=${encodeURIComponent(
    token
  )}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

export function clearAuthCookie() {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${PAYMENT_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
}

function countryFromIban(iban?: string) {
  const code = iban?.replace(/\s+/g, "").slice(0, 2).toUpperCase();
  if (code === "PL") return { country: "Poland", countryCode: "PL" };
  if (code === "TR") return { country: "Turkey", countryCode: "TR" };
  if (code === "US") return { country: "United States", countryCode: "US" };
  if (code === "DE") return { country: "Germany", countryCode: "DE" };
  if (code === "GB") return { country: "United Kingdom", countryCode: "GB" };
  if (code === "NL") return { country: "Netherlands", countryCode: "NL" };
  if (code === "LT") return { country: "Lithuania", countryCode: "LT" };
  if (code) return { country: code, countryCode: code };
  return {};
}

function pushAccount(
  accounts: PaymentAccount[],
  account: PaymentAccount | null
) {
  if (!account) return;
  if (
    !account.iban &&
    !account.accountNumber &&
    !account.routingNumber &&
    !account.swift
  ) {
    return;
  }

  const inferred = countryFromIban(account.iban);
  accounts.push({
    ...account,
    country: account.country || inferred.country,
    countryCode: account.countryCode || inferred.countryCode,
  });
}

export function getPaymentDetailsFromEnv(): PaymentDetails {
  const accounts: PaymentAccount[] = [];

  pushAccount(accounts, {
    label: "Enpara",
    country: "Turkey",
    countryCode: "TR",
    bank: "Enpara",
    currency: "TRY",
    iban: process.env.PAYMENT_IBAN_ENPARA,
  });

  pushAccount(accounts, {
    label: "Denizbank TRY",
    country: "Turkey",
    countryCode: "TR",
    bank: "Denizbank",
    currency: "TRY",
    iban: process.env.PAYMENT_IBAN_DENIZBANK_TRY,
  });

  pushAccount(accounts, {
    label: "Denizbank EUR",
    country: "Turkey",
    countryCode: "TR",
    bank: "Denizbank",
    currency: "EUR",
    iban: process.env.PAYMENT_IBAN_DENIZBANK_EUR,
  });

  pushAccount(accounts, {
    label: process.env.PAYMENT_PL_LABEL || "Polish PLN",
    country: "Poland",
    countryCode: "PL",
    bank: process.env.PAYMENT_PL_BANK_NAME,
    currency: "PLN",
    iban: process.env.PAYMENT_IBAN_PL_PLN,
    accountNumber: process.env.PAYMENT_PL_ACCOUNT_NUMBER,
    swift: process.env.PAYMENT_PL_SWIFT,
    notes: process.env.PAYMENT_PL_NOTES,
  });

  pushAccount(accounts, {
    label: process.env.PAYMENT_PL_EUR_LABEL || "Polish EUR",
    country: "Poland",
    countryCode: "PL",
    bank: process.env.PAYMENT_PL_BANK_NAME,
    currency: "EUR",
    iban: process.env.PAYMENT_IBAN_PL_EUR,
    swift: process.env.PAYMENT_PL_SWIFT,
    notes: process.env.PAYMENT_PL_EUR_NOTES,
  });

  pushAccount(accounts, {
    label: "US Account",
    country: "United States",
    countryCode: "US",
    bank: process.env.PAYMENT_US_BANK_NAME,
    currency: "USD",
    accountNumber: process.env.PAYMENT_US_ACCOUNT_NUMBER,
    routingNumber: process.env.PAYMENT_US_ROUTING_NUMBER,
    accountType: process.env.PAYMENT_US_ACCOUNT_TYPE,
    notes: process.env.PAYMENT_US_NOTES,
  });

  pushAccount(accounts, {
    label: process.env.PAYMENT_EXTRA_LABEL || "Additional account",
    country: process.env.PAYMENT_EXTRA_COUNTRY,
    countryCode: process.env.PAYMENT_EXTRA_COUNTRY_CODE,
    bank: process.env.PAYMENT_EXTRA_BANK,
    currency: process.env.PAYMENT_EXTRA_CURRENCY,
    iban: process.env.PAYMENT_EXTRA_IBAN,
    accountNumber: process.env.PAYMENT_EXTRA_ACCOUNT_NUMBER,
    routingNumber: process.env.PAYMENT_EXTRA_ROUTING_NUMBER,
    swift: process.env.PAYMENT_EXTRA_SWIFT,
    notes: process.env.PAYMENT_EXTRA_NOTES,
  });

  if (process.env.PAYMENT_EXTRA_JSON) {
    try {
      const extra = JSON.parse(process.env.PAYMENT_EXTRA_JSON) as
        | PaymentAccount
        | PaymentAccount[];
      const list = Array.isArray(extra) ? extra : [extra];
      list.forEach((item) => pushAccount(accounts, item));
    } catch {
      // Ignore malformed optional JSON extras.
    }
  }

  return {
    recipientName: process.env.PAYMENT_RECIPIENT_NAME || "Ongun Demirag",
    veem: {
      label: "Veem",
      link: process.env.PAYMENT_VEEM_LINK,
      email: process.env.PAYMENT_VEEM_EMAIL,
    },
    accounts,
    crypto: {
      label: process.env.PAYMENT_CRYPTO_LABEL || "Crypto",
      link: process.env.PAYMENT_CRYPTO_LINK,
    },
    notes: process.env.PAYMENT_NOTES,
  };
}
