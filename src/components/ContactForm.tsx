"use client";

import { useState } from "react";

const serviceOptions = [
  "Interior Painting",
  "Exterior Painting",
  "Deck / Fence / Boat Dock Staining",
  "Drywall Repair & Texturing",
  "Ceiling Repairs",
  "Wood Rot Repair",
  "Water Damage Repair",
  "Grab Bar Installation",
  "Basement Remodeling",
  "Bathroom Remodeling",
  "Tile & Flooring",
  "General Contracting",
  "Rental / Rehab Work",
  "Other",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Future: integrate with CRM
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section id="contact" className="bg-gray-light py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <svg
              className="w-16 h-16 text-green-500 mx-auto mb-4"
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
            <h3 className="text-2xl font-bold text-text-dark mb-2">
              Thank You!
            </h3>
            <p className="text-gray-600">
              We received your request and will get back to you within 24 hours.
              You can also call us at{" "}
              <a
                href="tel:+18168682299"
                className="text-primary font-semibold"
              >
                (816) 868-2299
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="bg-gray-light py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-3">
            Get Your Free Estimate
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Tell us about your project and we will provide a detailed, no-obligation estimate.
            Most quotes are returned within 24 hours.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg p-8 sm:p-10 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-sm"
                placeholder="John Smith"
              />
            </div>
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-sm"
                placeholder="(816) 555-0123"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-sm"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="service"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Service Needed *
            </label>
            <select
              id="service"
              name="service"
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-sm bg-white"
            >
              <option value="">Select a service...</option>
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Project Details
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-colors text-sm resize-none"
              placeholder="Tell us about your project: rooms, square footage, timeline, etc."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-accent hover:bg-accent-dark text-white py-4 rounded-lg font-semibold text-lg transition-colors shadow-md hover:shadow-lg cursor-pointer"
          >
            Request Free Estimate
          </button>

          <p className="text-xs text-center text-gray-400">
            No spam, no obligation. Your info stays with us.
          </p>
        </form>
      </div>
    </section>
  );
}
