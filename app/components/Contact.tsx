"use client";

import { useState } from "react";
import { profile, contact } from "@/app/data/content";

const MailIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
    <rect x="2" y="4" width="20" height="16" rx="2" />
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// Renders a headline line, highlighting the configured accent word.
function Line({ text }: { text: string }) {
  const parts = text.split(new RegExp(`(${contact.accentWord})`, "g"));
  return (
    <>
      {parts.map((part, i) =>
        part === contact.accentWord ? (
          <span key={i} className="text-accent">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  // Sends the message to your inbox via Web3Forms (no backend needed).
  // Paste your access key into `contact.web3formsKey` in app/data/content.ts.
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: contact.web3formsKey,
          subject: `Portfolio inquiry from ${form.name || "someone"}`,
          from_name: "Portfolio Contact Form",
          name: form.name,
          email: form.email,
          replyto: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full bg-base border border-neutral-800 p-4 text-base text-text outline-none transition-colors focus:border-accent placeholder:text-neutral-600";

  return (
    <footer id="contact" className="border-t border-neutral-900 bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="mb-8 text-4xl font-extrabold tracking-tighter text-text sm:text-5xl md:text-7xl">
              {contact.lines.map((line, i) => (
                <span key={i} className="block">
                  <Line text={line} />
                </span>
              ))}
            </h2>
            <p className="mb-12 max-w-md text-lg text-muted">{contact.blurb}</p>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex max-w-full items-center gap-3 break-all border-b border-neutral-700 pb-2 font-mono text-lg text-text transition-colors hover:border-accent hover:text-accent sm:text-2xl"
            >
              <span className="shrink-0">
                <MailIcon />
              </span>
              {profile.email}
            </a>
          </div>

          <div className="space-y-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    name="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={field}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    name="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={field}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  name="message"
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={field}
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-text py-4 font-bold uppercase tracking-widest text-base transition-colors duration-300 hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                style={{ color: "var(--color-base)" }}
              >
                {status === "sending" ? "Sending…" : "Send Message"}
              </button>

              {status === "success" ? (
                <p className="text-sm text-accent">
                  Thanks — your message has been sent. I&apos;ll get back to you
                  soon.
                </p>
              ) : null}
              {status === "error" ? (
                <p className="text-sm text-red-400">
                  Something went wrong. Please email me directly at{" "}
                  {profile.email}.
                </p>
              ) : null}
            </form>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-neutral-800 pt-8 sm:mt-24 md:flex-row">
          <p className="font-mono text-sm text-neutral-600">
            © {new Date().getFullYear()} {profile.fullName.toUpperCase()}. ALL
            RIGHTS RESERVED.
          </p>
          <div className="flex gap-6 text-neutral-500">
            {profile.socials.linkedin ? (
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center transition-colors hover:text-accent"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
            ) : null}
            {profile.socials.github ? (
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center transition-colors hover:text-accent"
                aria-label="GitHub"
              >
                <GithubIcon />
              </a>
            ) : null}
            <a
              href={`mailto:${profile.email}`}
              className="flex h-11 w-11 items-center justify-center transition-colors hover:text-accent"
              aria-label="Email"
            >
              <MailIcon size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
