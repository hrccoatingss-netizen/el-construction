"use client";

import { useState } from "react";

const roleOptions = [
  "Athlete",
  "Content Creator",
  "Team / Brand",
  "Other",
];

export default function WaitlistForm() {
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Future: integrate with CRM / email list
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section id="waitlist" className="bg-primary py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="bg-surface-dark rounded-2xl border border-white/10 p-12">
            <svg
              className="w-16 h-16 text-accent-secondary mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-2xl font-bold text-white font-[var(--font-heading)] mb-2">
              You&apos;re on the List!
            </h3>
            <p className="text-white/60">
              We will notify you as soon as C1 Productions launches. Follow us
              on{" "}
              <a
                href="https://instagram.com/c1.prod"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent font-semibold hover:underline"
              >
                @c1.prod
              </a>{" "}
              for updates.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="waitlist" className="bg-primary py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Early Access
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-[var(--font-heading)] mt-2 mb-3">
            Join the Waitlist
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Be the first to know when C1 Productions launches. Whether you are an
            athlete looking for content or a creator ready to get booked, we want
            to hear from you.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-surface-dark rounded-2xl border border-white/10 p-8 sm:p-10 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-white/70 mb-1.5"
              >
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:ring-2 focus:ring-accent focus:border-accent transition-colors text-sm"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-white/70 mb-1.5"
              >
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:ring-2 focus:ring-accent focus:border-accent transition-colors text-sm"
                placeholder="you@email.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="role"
                className="block text-sm font-medium text-white/70 mb-1.5"
              >
                I am a... *
              </label>
              <select
                id="role"
                name="role"
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:ring-2 focus:ring-accent focus:border-accent transition-colors text-sm"
              >
                <option value="" className="bg-surface-dark">Select your role...</option>
                {roleOptions.map((option) => (
                  <option key={option} value={option} className="bg-surface-dark">
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="city"
                className="block text-sm font-medium text-white/70 mb-1.5"
              >
                City
              </label>
              <input
                type="text"
                id="city"
                name="city"
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:ring-2 focus:ring-accent focus:border-accent transition-colors text-sm"
                placeholder="Your city"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-white/70 mb-1.5"
            >
              Anything else?
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:ring-2 focus:ring-accent focus:border-accent transition-colors text-sm resize-none"
              placeholder="Tell us about what you are looking for..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-accent to-accent-dark hover:from-accent-light hover:to-accent text-white py-4 rounded-lg font-semibold text-lg transition-all shadow-md hover:shadow-accent/25 hover:shadow-lg cursor-pointer"
          >
            Join the Waitlist
          </button>

          <p className="text-xs text-center text-white/30">
            No spam. We will only reach out when the platform is ready.
          </p>
        </form>
      </div>
    </section>
  );
}
