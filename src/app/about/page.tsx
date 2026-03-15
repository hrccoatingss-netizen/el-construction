import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "About E.L. Construction LLC | Kansas City Painting & Remodeling Since 2013",
  description:
    "Learn about E.L. Construction LLC, owned by Josh and Melissa Toye. 12+ years serving Kansas City with painting, remodeling, and general contracting. BBB A+ rated, EPA Lead-Safe Certified.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl font-black mt-2 mb-6">
              Building Trust, One Project at a Time
            </h1>
            <p className="text-lg text-white/80 leading-relaxed">
              E.L. Construction LLC has been serving the Kansas City metro since
              2013. We are a family-owned company committed to quality
              craftsmanship, honest pricing, and customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <h2 className="text-3xl font-bold text-text-dark mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Josh and Melissa Toye founded E.L. Construction LLC in October
                  2013 with a simple mission: deliver quality work at fair
                  prices. What started as a small painting operation has grown
                  into a full-service construction company serving homeowners,
                  landlords, and property managers across the Kansas City metro.
                </p>
                <p>
                  Over the past 12+ years, we have built a reputation for
                  meticulous prep work, clean job sites, and finishes that last.
                  Our team brings over 60 combined years of experience in
                  painting, remodeling, and general contracting.
                </p>
                <p>
                  We carry 2 EPA Certified Lead Renovators on staff, which means
                  we are qualified and equipped to safely handle work on homes
                  built before 1978. Safety and compliance are never
                  afterthoughts here.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gray-light rounded-xl p-8">
                <h3 className="text-lg font-bold text-text-dark mb-4">
                  Company Highlights
                </h3>
                <ul className="space-y-3">
                  {[
                    "Founded October 2013 in Kansas City, MO",
                    "Owned by Josh and Melissa Toye",
                    "60+ combined years of team experience",
                    "2 EPA Certified Lead Renovators on staff",
                    "BBB A+ rating",
                    "5.0 rating on Houzz",
                    "98% recommendation rate on Facebook",
                    "Uses Sherwin Williams, Benjamin Moore, and Behr",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-gray-600">
                      <svg
                        className="w-5 h-5 text-accent shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-text-dark">
              What Sets Us Apart
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Quality Craftsmanship",
                description:
                  "We never cut corners. Proper surface prep, premium paints, and attention to detail on every single project.",
              },
              {
                title: "Honest Pricing",
                description:
                  "Transparent, detailed estimates with no hidden fees. You know exactly what you are paying for before we start.",
              },
              {
                title: "Clear Communication",
                description:
                  "We keep you informed every step of the way. Questions get answered fast, and timelines are respected.",
              },
              {
                title: "Safety First",
                description:
                  "With 2 EPA Certified Lead Renovators, we take safety seriously. Fully insured for your peace of mind.",
              },
              {
                title: "Clean Job Sites",
                description:
                  "We respect your home. Daily cleanup, furniture protection, and no mess left behind when we are done.",
              },
              {
                title: "Full-Service Solutions",
                description:
                  "Painting, staining, drywall, remodeling, and more. One trusted contractor for everything your home needs.",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-xl p-8 shadow-sm border border-gray-100"
              >
                <h3 className="font-bold text-text-dark mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-white/80 mb-8">
            Get a free, no-obligation estimate. Call us or fill out the form
            below.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+18168682299"
              className="inline-flex items-center justify-center bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-light transition-colors"
            >
              Call (816) 868-2299
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg font-semibold transition-colors"
            >
              Get Free Estimate
            </Link>
          </div>
        </div>
      </section>

      <ContactForm />
    </>
  );
}
