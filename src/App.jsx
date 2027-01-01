import { useState } from "react";

function LinkIcon({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M10 13.8a4.25 4.25 0 0 0 6.36.46l3-3a4.25 4.25 0 0 0-6.01-6.01l-1.72 1.72M14 10.2a4.25 4.25 0 0 0-6.36-.46l-3 3a4.25 4.25 0 0 0 6.01 6.01l1.72-1.72"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
      <path
        d="M4.167 10h11.666m0 0-5-5m5 5-5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export default function App() {
  const [url, setUrl] = useState("");
  const [shortenedLink, setShortenedLink] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setShortenedLink(null);
    setCopied(false);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/urls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "We couldn't shorten that link.");
      }

      setShortenedLink(result);
    } catch (requestError) {
      setError(
        requestError.message ||
          "Couldn't reach the server. Please try again in a moment.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shortenedLink.shortUrl);
      setCopied(true);
    } catch {
      setError("Copy isn't available here. Select and copy the short link.");
    }
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a aria-label="Linkly home" className="brand" href="/">
          <span className="brand-mark">
            <LinkIcon />
          </span>
          <span>linkly</span>
        </a>
        <a className="header-link" href="#how-it-works">
          How it works
        </a>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hero">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              YOUR LINKS, A LITTLE MORE LOVABLE
            </span>
            <h1 id="hero-title">
              Big links.
              <br />
              <span>Little links.</span>
              <br />
              <span className="accent-line">Big possibilities.</span>
            </h1>
            <p className="hero-description">
              Turn long, clunky URLs into short links that are easy to share
              and remember.
            </p>
          </div>

          <div className="shortener-card">
            <div className="card-heading">
              <div>
                <h2>Shorten a link</h2>
                <p>Paste your long URL below to get started.</p>
              </div>
              <span aria-hidden="true" className="card-sparkle">
                ✳
              </span>
            </div>

            <form className="shortener-form" onSubmit={handleSubmit}>
              <label htmlFor="url-input">Your destination URL</label>
              <div className="input-wrap">
                <LinkIcon className="input-icon" />
                <input
                  autoComplete="url"
                  id="url-input"
                  onChange={(event) => setUrl(event.target.value)}
                  placeholder="https://your-very-long-link.com/..."
                  required
                  type="url"
                  value={url}
                />
              </div>
              <button className="submit-button" disabled={isSubmitting} type="submit">
                <span>{isSubmitting ? "Making it short..." : "Shorten link"}</span>
                {!isSubmitting && <ArrowIcon />}
              </button>
            </form>

            {error && (
              <p aria-live="polite" className="message message-error" role="alert">
                {error}
              </p>
            )}

            {shortenedLink && (
              <div aria-live="polite" className="result-card">
                <div className="result-copy">
                  <span className="result-label">YOUR SHORT LINK</span>
                  <a href={shortenedLink.shortUrl} rel="noreferrer" target="_blank">
                    {shortenedLink.shortUrl}
                  </a>
                  <span className="original-url">{shortenedLink.originalUrl}</span>
                </div>
                <button className="copy-button" onClick={copyLink} type="button">
                  {copied ? "Copied!" : "Copy link"}
                </button>
              </div>
            )}

            <p className="privacy-note">
              <span aria-hidden="true">⌑</span>
              Free to use. No account needed.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="how-title"
          className="steps-section"
          id="how-it-works"
        >
          <div className="section-heading">
            <span className="eyebrow">THREE LITTLE STEPS</span>
            <h2 id="how-title">Short links, no fuss.</h2>
          </div>
          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <span aria-hidden="true" className="step-icon step-icon-peach">
                ↗
              </span>
              <h3>Paste your link</h3>
              <p>Drop in any long URL you want to make more shareable.</p>
            </article>
            <article className="step-card">
              <span className="step-number">02</span>
              <span aria-hidden="true" className="step-icon step-icon-lilac">
                ✳
              </span>
              <h3>Make it little</h3>
              <p>We turn it into a neat little link in just a second.</p>
            </article>
            <article className="step-card">
              <span className="step-number">03</span>
              <span aria-hidden="true" className="step-icon step-icon-mint">
                ↗
              </span>
              <h3>Share it anywhere</h3>
              <p>Copy your new link and send it wherever life takes you.</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a aria-label="Linkly home" className="brand footer-brand" href="/">
          <span className="brand-mark">
            <LinkIcon />
          </span>
          <span>linkly</span>
        </a>
        <p>Good things come in short links.</p>
        <span className="footer-note">Made for sharing <span aria-hidden="true">♥</span></span>
      </footer>
    </div>
  );
}
