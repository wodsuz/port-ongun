import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";

// Shows nothing until the newsletter settings exist on the server.
const Newsletter = () => {
  const [enabled, setEnabled] = useState(false);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/newsletter")
      .then((response) => response.json())
      .then((data) => setEnabled(data.enabled === true))
      .catch(() => setEnabled(false));
  }, []);

  if (!enabled) return null;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent, website }),
      });
      if (response.ok) {
        setDone(true);
        return;
      }
      const data = await response.json().catch(() => ({}));
      setError(data.error || "Sign-up did not work. Please try again later.");
    } catch {
      setError("Sign-up did not work. Please try again later.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section aria-labelledby="newsletter-title" className="max-w-md mx-auto mb-5 text-left">
      <h2 id="newsletter-title" className="text-lg font-semibold">
        Newsletter
      </h2>
      {done ? (
        <p role="status" className="mt-2">
          Please check your inbox and click the link to confirm your address.
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label className="block mt-2" htmlFor="newsletter-email">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full px-4 py-2 mt-1 text-black bg-white border border-gray-400 rounded-xl dark:text-white dark:bg-dark-100"
          />
          <div className="hidden" aria-hidden="true">
            <label htmlFor="newsletter-website">Leave this empty</label>
            <input
              id="newsletter-website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>
          <label className="flex items-start gap-2 mt-3">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-1"
            />
            <span>
              I agree to receive emails from Ongun Demirağ about web development and automation. I
              can stop at any time with the unsubscribe link in every email. See the{" "}
              <Link href="/privacy" className="underline">
                privacy policy
              </Link>
              .
            </span>
          </label>
          {error ? (
            <p role="alert" className="mt-2 text-[#d6006b] dark:text-[#ff5aa9]">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={sending}
            className="px-5 py-2 mt-3 text-sm text-white rounded-full bg-gradient-to-r from-indigo-purple to-indigo-red disabled:opacity-60"
          >
            {sending ? "Sending..." : "Sign up"}
          </button>
        </form>
      )}
    </section>
  );
};

export default Newsletter;
