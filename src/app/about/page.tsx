import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About C1 Productions | The Vision Behind the Platform",
  description:
    "C1 Productions is building the go-to marketplace for sports content creators and athletes. Learn about our mission to bridge the gap between creators and clients.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary relative overflow-hidden py-24">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-white font-[var(--font-heading)] mt-2 mb-6">
              Bridging Athletes{" "}
              <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
                &amp; Creators
              </span>
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              C1 Productions started with a simple observation: athletes need
              great content, and talented creators need clients. We are building
              the platform that makes finding each other effortless.
            </p>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-24 bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <h2 className="text-3xl font-bold text-white font-[var(--font-heading)] mb-6">
                The Vision
              </h2>
              <div className="space-y-4 text-white/50 leading-relaxed">
                <p>
                  In the world of sports, content is everything. Athletes need
                  highlight reels for recruiting, brands need engaging social
                  content, and teams need professional event coverage. But finding
                  the right creator has always been a pain.
                </p>
                <p>
                  You DM someone, they are unavailable. You ask around, and nobody
                  knows a good videographer in your area. You scroll through
                  hashtags hoping to find someone who actually shoots your sport.
                  It is a broken process.
                </p>
                <p>
                  C1 Productions fixes that. We are building a marketplace where
                  athletes can browse verified creators, see their work, read
                  reviews, compare pricing, and book instantly. And for creators, it
                  means no more chasing clients. They find you.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white/5 rounded-xl p-8 border border-white/10">
                <h3 className="text-lg font-bold text-white font-[var(--font-heading)] mb-4">
                  What We Are Building
                </h3>
                <ul className="space-y-3">
                  {[
                    "A curated marketplace of sports content creators",
                    "Portfolio and reel hosting for creators",
                    "Booking and secure payment processing",
                    "Review and rating system for quality assurance",
                    "Search and filter by sport, location, and budget",
                    "Direct messaging between athletes and creators",
                    "Mobile-first experience for on-the-go booking",
                    "Creator analytics and earnings dashboard",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-white/50">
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
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-white font-[var(--font-heading)]">
              Our Principles
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Creator First",
                description:
                  "We built this for creators. Fair payouts, no hidden fees, and tools that help you grow your business.",
              },
              {
                title: "Quality Over Quantity",
                description:
                  "Every creator on the platform is vetted. Athletes get top-tier content, every single time.",
              },
              {
                title: "Transparent Pricing",
                description:
                  "No surprises. Creators set their own prices. Athletes see the total cost upfront before booking.",
              },
              {
                title: "Community Driven",
                description:
                  "Reviews, ratings, and repeat bookings build trust. The best creators rise to the top organically.",
              },
              {
                title: "All Sports, All Levels",
                description:
                  "From high school athletes building recruiting profiles to pro teams needing event coverage. Everyone belongs here.",
              },
              {
                title: "Built to Scale",
                description:
                  "Starting local, going national. The platform is designed to grow with the sports content industry.",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="bg-white/5 rounded-xl p-8 border border-white/10 hover:border-accent/20 transition-colors"
              >
                <h3 className="font-bold text-white mb-3 font-[var(--font-heading)]">
                  {value.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent-dark" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="max-w-3xl mx-auto px-4 py-20 relative z-10 text-center">
          <h2 className="text-3xl font-bold text-white font-[var(--font-heading)] mb-4">
            Be Part of the Movement
          </h2>
          <p className="text-white/80 mb-8">
            Join the waitlist and be the first to access C1 Productions when we
            launch. The future of sports content starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://instagram.com/c1.prod"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold transition-colors border border-white/20"
            >
              Follow @c1.prod
            </a>
            <Link
              href="/#waitlist"
              className="inline-flex items-center justify-center bg-white text-accent hover:bg-gray-100 px-8 py-4 rounded-xl font-bold transition-colors shadow-xl"
            >
              Join the Waitlist
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
