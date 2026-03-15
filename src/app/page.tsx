import Link from "next/link";
import FAQAccordion from "@/components/FAQAccordion";
import ContactForm from "@/components/ContactForm";

const services = [
  {
    title: "Interior Painting",
    description:
      "Transform your living spaces with flawless interior painting. We handle walls, ceilings, trim, and cabinetry with precision and premium paints.",
    href: "/services/interior-painting",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    title: "Exterior Painting",
    description:
      "Boost your curb appeal and protect your home from the elements. Expert surface prep, priming, and long-lasting exterior finishes.",
    href: "/services/exterior-painting",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "Deck & Fence Staining",
    description:
      "Restore and protect your deck, fence, pergola, or boat dock with professional staining. We bring weathered wood back to life.",
    href: "/services/deck-fence-staining",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
  {
    title: "Drywall Repair",
    description:
      "Holes, cracks, water stains, or outdated textures? We repair and refinish drywall so it looks like new, ready for paint.",
    href: "/services/drywall-repair",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
  },
  {
    title: "Remodeling",
    description:
      "From basement finishing to full bathroom remodels, tile, and flooring. We handle the entire renovation from start to finish.",
    href: "/services/remodeling",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: "General Contracting",
    description:
      "Rental turnovers, rehab projects, grab bar installs, wood rot and water damage repairs. One contractor for every project.",
    href: "/services/general-contracting",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

const reviews = [
  {
    name: "Sarah M.",
    location: "Northland KC",
    rating: 5,
    text: "Josh and his team did an amazing job on our entire interior. They were professional, clean, and the attention to detail was outstanding. Highly recommend E.L. Construction!",
  },
  {
    name: "Mike R.",
    location: "Platte County",
    rating: 5,
    text: "We hired them for deck staining and drywall repair. Both jobs came out perfect. Fair pricing, great communication, and they finished on time. Will use again.",
  },
  {
    name: "Linda T.",
    location: "Gladstone",
    rating: 5,
    text: "Best painting company in the KC area. They prepped everything properly, used quality Sherwin Williams paint, and left our house looking brand new. Five stars all the way.",
  },
];

const serviceAreas = [
  "Northland Kansas City",
  "Platte County",
  "Clay County",
  "Jackson County",
  "Gladstone",
  "Parkville",
  "North Kansas City",
  "Liberty",
  "Weatherby Lake",
  "Riverside",
];

const faqItems = [
  {
    question: "What areas do you serve in the Kansas City metro?",
    answer:
      "We primarily serve the Northland Kansas City area, including Platte County, Clay County, Jackson County, Gladstone, Parkville, North KC, Liberty, Weatherby Lake, and Riverside. Contact us if you are outside these areas and we will let you know if we can help.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Yes. E.L. Construction LLC is fully licensed and insured. We also have 2 EPA Certified Lead Renovators on staff, which is required for work on homes built before 1978.",
  },
  {
    question: "What paint brands do you use?",
    answer:
      "We use premium paints from Sherwin Williams, Benjamin Moore, and Behr. We are happy to recommend the best product for your specific project and surface type.",
  },
  {
    question: "How long have you been in business?",
    answer:
      "E.L. Construction LLC was founded in October 2013. With over 12 years in business and 60+ combined years of team experience, we bring deep expertise to every project.",
  },
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes! We provide free, no-obligation estimates for all of our services. Just give us a call at (816) 868-2299 or fill out our contact form and we will get back to you within 24 hours.",
  },
  {
    question: "What types of projects do you handle besides painting?",
    answer:
      "Beyond painting, we offer deck and fence staining, drywall repair and texturing, ceiling repairs, wood rot repair, water damage repair, grab bar installation, basement and bathroom remodeling, tile and flooring, and general contracting for rental and rehab properties.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 relative">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-medium">
                BBB A+ Rated
              </span>
              <span className="bg-white/10 text-white/90 px-3 py-1 rounded-full text-sm font-medium">
                EPA Lead-Safe Certified
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
              Kansas City&apos;s Trusted{" "}
              <span className="text-accent">Painting &amp; Remodeling</span>{" "}
              Experts
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed mb-8 max-w-2xl">
              Over 12 years of quality craftsmanship and 60+ combined years of
              team experience. From interior painting to full remodels, we do it
              right the first time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
              >
                Get a Free Estimate
              </Link>
              <a
                href="tel:+18168682299"
                className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors border border-white/20"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                (816) 868-2299
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-white py-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-6">
            {[
              { value: "12+", label: "Years in Business" },
              { value: "60+", label: "Combined Years Experience" },
              { value: "A+", label: "BBB Rating" },
              { value: "5.0", label: "Houzz Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-black text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-accent py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Painting, Remodeling &amp; More
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-6">
            One call handles it all. From a single room repaint to a full
            basement remodel, we bring the experience and craftsmanship your
            project deserves.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center bg-white text-accent hover:bg-gray-light px-8 py-3 rounded-lg font-semibold transition-colors shadow-md"
          >
            Start Your Project
          </Link>
        </div>
      </section>

      {/* About / Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                About E.L. Construction
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mt-2 mb-6">
                Family-Owned. Locally Trusted. Since 2013.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded by Josh and Melissa Toye in October 2013, E.L.
                Construction LLC has grown into one of Kansas City&apos;s most
                trusted painting and remodeling companies. With a combined 60+
                years of team experience, we bring deep expertise to every
                project.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We are proud to have 2 EPA Certified Lead Renovators on staff,
                ensuring safe and compliant work on older homes. Our commitment
                to quality has earned us a BBB A+ rating, a 5.0 on Houzz, and a
                98% recommendation rate on Facebook.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="bg-primary/5 text-primary px-4 py-2 rounded-lg text-sm font-medium">
                  BBB A+ Rated
                </span>
                <span className="bg-primary/5 text-primary px-4 py-2 rounded-lg text-sm font-medium">
                  EPA Lead-Safe Certified
                </span>
                <span className="bg-primary/5 text-primary px-4 py-2 rounded-lg text-sm font-medium">
                  12+ Years Experience
                </span>
              </div>
            </div>
            <div className="bg-gray-light rounded-2xl p-8 sm:p-10">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-primary rounded-full mx-auto flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-white">JT</span>
                </div>
                <h3 className="text-xl font-bold text-text-dark">
                  Josh &amp; Melissa Toye
                </h3>
                <p className="text-gray-500 text-sm">Owners, E.L. Construction LLC</p>
              </div>
              <div className="space-y-4 text-sm text-gray-600">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Founded October 2013 in Kansas City, MO</span>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>2 EPA Certified Lead Renovators on staff</span>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>60+ combined years of industry experience</span>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>BBB A+ rating, 5.0 on Houzz, 98% Facebook recommend</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              What We Do
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mt-2">
              Our Services
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-accent/30"
              >
                <div className="text-primary group-hover:text-accent transition-colors mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-text-dark mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
                <span className="inline-flex items-center text-accent font-medium text-sm mt-4 group-hover:gap-2 transition-all">
                  Learn More
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Paint Brands */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Quality Products
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-text-dark mt-2 mb-10">
            We Use the Best Paint Brands
          </h2>
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            {["Sherwin Williams", "Benjamin Moore", "Behr"].map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center bg-gray-light rounded-xl p-6 sm:p-8"
              >
                <span className="text-lg sm:text-xl font-bold text-primary/70 text-center">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              The E.L. Difference
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mt-2">
              Why Choose Us
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "12+ Years Experience",
                description:
                  "Serving Kansas City since 2013 with 60+ combined years of team expertise.",
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                title: "EPA Lead Certified",
                description:
                  "2 certified lead renovators on staff for safe work on pre-1978 homes.",
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
              },
              {
                title: "BBB A+ Rated",
                description:
                  "Top-rated by the Better Business Bureau with a 5.0 on Houzz and 98% Facebook recommend.",
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                ),
              },
              {
                title: "Full-Service Contractor",
                description:
                  "Painting, staining, drywall, remodeling, and general contracting. One call does it all.",
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-8 text-center shadow-sm border border-gray-100"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 text-primary rounded-xl mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-text-dark mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mt-2">
              What Our Customers Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="bg-gray-light rounded-xl p-8 border border-gray-100"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-accent"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-text-dark">{review.name}</p>
                  <p className="text-xs text-gray-400">{review.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
            Proudly Serving the Kansas City Metro
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="bg-white/10 text-white px-5 py-2.5 rounded-full text-sm font-medium border border-white/10 hover:bg-white/20 transition-colors"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mt-2">
              Frequently Asked Questions
            </h2>
          </div>
          <FAQAccordion items={faqItems} />
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />
    </>
  );
}
