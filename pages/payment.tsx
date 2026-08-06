import { FormEvent, ReactNode, useEffect, useState } from "react";
import Head from "next/head";
import { FiCopy, FiCheck, FiExternalLink, FiLock, FiUnlock } from "react-icons/fi";
import type { PaymentAccount, PaymentDetails } from "../lib/paymentAuth";

async function copyText(value: string) {
  if (!value) return false;

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fall through to legacy copy.
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(textarea);
  return ok;
}

function formatIban(iban?: string) {
  if (!iban) return "";
  const compact = iban.replace(/\s+/g, "").toUpperCase();
  return compact.replace(/(.{4})/g, "$1 ").trim();
}

function flagFor(countryCode?: string) {
  if (!countryCode || countryCode.length !== 2) return "🏦";
  const code = countryCode.toUpperCase();
  return String.fromCodePoint(
    ...[...code].map((char) => 127397 + char.charCodeAt(0))
  );
}

function accentFor(countryCode?: string) {
  switch (countryCode) {
    case "PL":
      return "from-[#dc143c]/30 via-[#ffffff10] to-[#dc143c]/10";
    case "TR":
      return "from-[#e30a17]/25 via-[#ffffff08] to-[#e30a17]/10";
    case "US":
      return "from-[#3c3b6e]/30 via-[#ffffff08] to-[#b22234]/20";
    default:
      return "from-indigo-purple/30 via-transparent to-indigo-red/20";
  }
}

function formatAccountBlock(account: PaymentAccount, recipientName: string) {
  return [
    account.label,
    account.country ? `Country: ${account.country}` : "",
    `Recipient: ${recipientName}`,
    account.bank ? `Bank: ${account.bank}` : "",
    account.currency ? `Currency: ${account.currency}` : "",
    account.iban ? `IBAN: ${account.iban.replace(/\s+/g, "")}` : "",
    account.accountNumber ? `Account number: ${account.accountNumber}` : "",
    account.routingNumber ? `Routing number: ${account.routingNumber}` : "",
    account.accountType ? `Account type: ${account.accountType}` : "",
    account.swift ? `SWIFT / BIC: ${account.swift}` : "",
    account.notes ? `Notes: ${account.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function formatAllDetails(details: PaymentDetails) {
  const blocks: string[] = [`Recipient: ${details.recipientName}`];

  if (details.veem?.link || details.veem?.email) {
    blocks.push(
      [
        details.veem.label || "Veem",
        details.veem.link ? `Link: ${details.veem.link}` : "",
        details.veem.email ? `Email: ${details.veem.email}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    );
  }

  details.accounts.forEach((account) => {
    blocks.push(formatAccountBlock(account, details.recipientName));
  });

  if (details.crypto?.link) {
    blocks.push(
      [details.crypto.label || "Crypto", `Link: ${details.crypto.link}`].join(
        "\n"
      )
    );
  }

  if (details.notes) blocks.push(`Notes:\n${details.notes}`);
  return blocks.join("\n\n");
}

const PaymentPage = () => {
  const [password, setPassword] = useState("");
  const [details, setDetails] = useState<PaymentDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [copiedKey, setCopiedKey] = useState("");

  const loadDetails = async () => {
    try {
      const response = await fetch("/api/payment/details");
      if (!response.ok) {
        setDetails(null);
        return;
      }
      setDetails((await response.json()) as PaymentDetails);
    } catch {
      setDetails(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetails();
  }, []);

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/payment/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setError(data.error || "Invalid password");
        return;
      }

      const detailsResponse = await fetch("/api/payment/details");
      if (!detailsResponse.ok) {
        setError("Signed in, but payment details are unavailable.");
        return;
      }

      setDetails((await detailsResponse.json()) as PaymentDetails);
      setPassword("");
    } catch {
      setError("Unable to sign in right now.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/payment/logout", { method: "POST" });
    setDetails(null);
    setPassword("");
    setError("");
  };

  const handleCopy = async (key: string, value: string) => {
    const ok = await copyText(value);
    if (!ok) {
      setError("Copy failed. Please select the text manually.");
      return;
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(""), 1800);
  };

  const CopyChip = ({
    copyKey,
    value,
    label = "Copy",
    large = false,
  }: {
    copyKey: string;
    value: string;
    label?: string;
    large?: boolean;
  }) => {
    const copied = copiedKey === copyKey;
    return (
      <button
        type="button"
        onClick={() => handleCopy(copyKey, value)}
        className={`inline-flex items-center gap-2 font-medium text-white transition duration-300 rounded-full bg-gradient-to-r from-indigo-purple to-indigo-red hover:scale-105 ${
          large ? "px-4 py-2 text-sm" : "px-3 py-1.5 text-xs"
        }`}
      >
        {copied ? <FiCheck /> : <FiCopy />}
        {copied ? "Copied" : label}
      </button>
    );
  };

  const MetaPill = ({ children }: { children: ReactNode }) => (
    <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold tracking-wide uppercase rounded-full bg-white/70 text-gray-700 dark:bg-dark-100 dark:text-gray-200">
      {children}
    </span>
  );

  const FieldTile = ({
    label,
    value,
    copyKey,
    copyValue,
    mono = false,
    emphasize = false,
  }: {
    label: string;
    value?: string;
    copyKey: string;
    copyValue?: string;
    mono?: boolean;
    emphasize?: boolean;
  }) => {
    if (!value) return null;
    const valueToCopy = copyValue ?? value;
    const copied = copiedKey === copyKey;

    return (
      <button
        type="button"
        onClick={() => handleCopy(copyKey, valueToCopy)}
        className={`w-full text-left p-3 transition duration-300 rounded-xl border border-white/40 dark:border-white/5 hover:border-primary/50 hover:bg-white/60 dark:hover:bg-dark-100 ${
          emphasize
            ? "bg-white/80 dark:bg-dark-100/80"
            : "bg-white/40 dark:bg-dark-500/40"
        }`}
        title="Click to copy"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-gray-500 dark:text-gray-400">
              {label}
            </p>
            <p
              className={`mt-1 break-all ${
                mono
                  ? "font-mono text-base md:text-lg tracking-wide"
                  : "font-medium"
              } ${emphasize ? "text-lg md:text-xl" : ""}`}
            >
              {value}
            </p>
          </div>
          <span
            className={`shrink-0 inline-flex items-center gap-1 px-2 py-1 text-[11px] rounded-full ${
              copied
                ? "bg-green-500/20 text-green-600 dark:text-green-300"
                : "bg-primary/10 text-primary dark:text-secondary"
            }`}
          >
            {copied ? <FiCheck /> : <FiCopy />}
            {copied ? "Copied" : "Copy"}
          </span>
        </div>
      </button>
    );
  };

  const AccountCard = ({
    account,
    index,
    recipientName,
  }: {
    account: PaymentAccount;
    index: number;
    recipientName: string;
  }) => {
    const formattedIban = formatIban(account.iban);
    const compactIban = account.iban?.replace(/\s+/g, "") || "";

    return (
      <article
        className={`relative overflow-hidden p-5 mt-4 text-left rounded-3xl border border-white/30 dark:border-white/5 bg-gradient-to-br ${accentFor(
          account.countryCode
        )} bg-gray-100 dark:bg-dark-200`}
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-purple to-indigo-red" />

        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-3xl leading-none">
                {flagFor(account.countryCode)}
              </span>
              <div>
                <h2 className="text-xl font-semibold md:text-2xl">
                  {account.label}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {[account.country, account.bank].filter(Boolean).join(" · ")}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {account.country ? <MetaPill>{account.country}</MetaPill> : null}
              {account.countryCode ? (
                <MetaPill>{account.countryCode}</MetaPill>
              ) : null}
              {account.bank ? <MetaPill>{account.bank}</MetaPill> : null}
              {account.currency ? <MetaPill>{account.currency}</MetaPill> : null}
            </div>
          </div>

          <CopyChip
            copyKey={`${index}-block`}
            value={formatAccountBlock(account, recipientName)}
            label="Copy account"
            large
          />
        </div>

        {formattedIban ? (
          <div className="mt-5">
            <FieldTile
              label="IBAN"
              value={formattedIban}
              copyKey={`${index}-iban`}
              copyValue={compactIban}
              mono
              emphasize
            />
          </div>
        ) : null}

        <div className="grid gap-3 mt-3 md:grid-cols-2">
          <FieldTile
            label="Country"
            value={account.country}
            copyKey={`${index}-country`}
          />
          <FieldTile
            label="Bank"
            value={account.bank}
            copyKey={`${index}-bank`}
          />
          <FieldTile
            label="Currency"
            value={account.currency}
            copyKey={`${index}-currency`}
          />
          <FieldTile
            label="SWIFT / BIC"
            value={account.swift}
            copyKey={`${index}-swift`}
            mono
          />
          <FieldTile
            label="Account number"
            value={account.accountNumber}
            copyKey={`${index}-account`}
            mono
          />
          <FieldTile
            label="Routing number"
            value={account.routingNumber}
            copyKey={`${index}-routing`}
            mono
          />
          <FieldTile
            label="Account type"
            value={account.accountType}
            copyKey={`${index}-type`}
          />
          <FieldTile
            label="Notes"
            value={account.notes}
            copyKey={`${index}-notes`}
          />
        </div>
      </article>
    );
  };

  return (
    <div className="flex-1 px-5 py-4 overflow-y-auto min-h-[70vh] lg:min-h-[78vh]">
      <Head>
        <title>Private Payment Access</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      {loading ? (
        <p className="py-10 text-center">Checking access...</p>
      ) : !details ? (
        <div className="flex items-center justify-center min-h-[55vh]">
          <form
            onSubmit={handleLogin}
            className="w-full max-w-md p-6 text-left border border-white/20 rounded-3xl bg-gradient-to-br from-indigo-purple/15 via-gray-100 to-indigo-red/15 dark:from-indigo-purple/20 dark:via-dark-200 dark:to-indigo-red/10"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 mb-4 text-white rounded-2xl bg-gradient-to-r from-indigo-purple to-indigo-red">
              <FiLock />
            </div>
            <h1 className="text-2xl font-semibold">Private payment access</h1>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              Enter the access password to unlock bank, IBAN, and transfer
              details.
            </p>
            <label className="block mt-6 text-sm font-medium" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full px-4 py-3 mt-2 text-black bg-white border border-gray-300 outline-none rounded-xl dark:text-white dark:bg-dark-100 dark:border-dark-500 focus:border-primary"
              required
            />
            {error ? <p className="mt-3 text-sm text-secondary">{error}</p> : null}
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center w-full gap-2 px-5 py-3 mt-5 text-sm text-white rounded-full bg-gradient-to-r from-indigo-purple to-indigo-red hover:scale-105 disabled:opacity-60"
            >
              <FiUnlock />
              {submitting ? "Checking..." : "Unlock details"}
            </button>
          </form>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto pb-8">
          <div className="p-5 text-left border border-white/20 rounded-3xl bg-gradient-to-br from-indigo-purple/15 via-gray-100 to-indigo-red/15 dark:from-indigo-purple/20 dark:via-dark-200 dark:to-indigo-red/10">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-primary">
                  Secure transfer desk
                </p>
                <h1 className="mt-1 text-3xl font-semibold">Payment details</h1>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                  Recipient{" "}
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("recipient", details.recipientName)
                    }
                    className="font-semibold underline decoration-primary/40 underline-offset-4 hover:text-primary"
                  >
                    {details.recipientName}
                  </button>
                  . Tap any field to copy.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <CopyChip
                  copyKey="all-details"
                  value={formatAllDetails(details)}
                  label="Copy everything"
                  large
                />
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm text-white rounded-full bg-gradient-to-r from-indigo-purple to-indigo-red hover:scale-105"
                >
                  <FiLock />
                  Lock
                </button>
              </div>
            </div>
          </div>

          {(details.veem?.link || details.veem?.email) && (
            <section className="p-5 mt-4 text-left border border-white/20 rounded-3xl bg-gray-100 dark:bg-dark-200">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold">
                    {details.veem.label || "Veem"}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    International transfer link
                  </p>
                </div>
                <CopyChip
                  copyKey="veem-block"
                  value={[
                    details.veem.label || "Veem",
                    details.veem.link ? `Link: ${details.veem.link}` : "",
                    details.veem.email ? `Email: ${details.veem.email}` : "",
                  ]
                    .filter(Boolean)
                    .join("\n")}
                  label="Copy Veem"
                  large
                />
              </div>
              <div className="grid gap-3 mt-4 md:grid-cols-2">
                <FieldTile
                  label="Veem link"
                  value={details.veem.link}
                  copyKey="veem-link"
                />
                <FieldTile
                  label="Veem email"
                  value={details.veem.email}
                  copyKey="veem-email"
                />
              </div>
              {details.veem.link ? (
                <a
                  href={details.veem.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-primary hover:underline"
                >
                  Open Veem <FiExternalLink />
                </a>
              ) : null}
            </section>
          )}

          {details.accounts.map((account, index) => (
            <AccountCard
              key={`${account.label}-${index}`}
              account={account}
              index={index}
              recipientName={details.recipientName}
            />
          ))}

          {details.crypto?.link ? (
            <section className="p-5 mt-4 text-left border border-white/20 rounded-3xl bg-gray-100 dark:bg-dark-200">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold">
                    {details.crypto.label || "Crypto"}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Digital asset checkout
                  </p>
                </div>
                <CopyChip
                  copyKey="crypto-block"
                  value={`${details.crypto.label || "Crypto"}\nLink: ${details.crypto.link}`}
                  label="Copy crypto"
                  large
                />
              </div>
              <div className="mt-4">
                <FieldTile
                  label="Payment link"
                  value={details.crypto.link}
                  copyKey="crypto-link"
                />
              </div>
              <a
                href={details.crypto.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-primary hover:underline"
              >
                Open checkout <FiExternalLink />
              </a>
            </section>
          ) : null}

          {details.notes ? (
            <section className="p-5 mt-4 text-left border border-white/20 rounded-3xl bg-gray-100 dark:bg-dark-200">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold">Notes</h2>
                <CopyChip
                  copyKey="notes"
                  value={details.notes}
                  label="Copy notes"
                />
              </div>
              <p className="mt-3 whitespace-pre-wrap">{details.notes}</p>
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default PaymentPage;
