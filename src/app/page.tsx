import Link from "next/link";
import FAQAccordion from "@/components/FAQAccordion";
import ContactForm from "@/components/ContactForm";

const steps = [
  {
    number: "01",
    title: "Browse Creators",
    description:
      "Search by sport, location, style, and budget. Find the perfect match for your project in seconds.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "View Their Work",
    description:
      "Check out portfolios, watch sample reels, read reviews from other athletes, and compare pricing.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Book Instantly",
    description:
      "Secure your creator with a few clicks. Confirm the date, pay securely, and get amazing content.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const athleteFeatures = [
  "Search by sport, style, and budget",
  "View portfolios and past work",
  "Read reviews from other athletes",
  "Book and pay securely",
];

const creatorFeatures = [
  "Create your professional profile",
  "Set your availability and pricing",
  "Get discovered by athletes and teams",
  "Get paid directly, hassle-free",
];

const contentTypes = [
  {
    title: "Game Day Highlights",
    description: "Cinematic highlight reels that capture every big play and clutch moment.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Training Videos",
    description: "Showcase your grind. Professional training and workout content that stands out.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Social Media Reels",
    description: "Scroll-stopping short-form content optimized for Instagram, TikTok, and YouTube Shorts.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Event Coverage",
    description: "Full event documentation for tournaments, combines, showcases, and camps.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Brand Partnerships",
    description: "Professional content for sponsorship deals, NIL campaigns, and brand collaborations.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Photo Shoots",
    description: "Professional sports photography for profiles, media kits, and social content.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const testimonials = [
  {
    name: "Marcus J.",
    role: "College Athlete",
    text: "Finding a videographer who actually understood sports used to be impossible. C1 makes it as easy as booking an Uber. My highlight reel got me noticed by three D1 programs.",
  },
  {
    name: "Daniela R.",
    role: "Content Creator",
    text: "Before C1, I was spending hours DMing athletes trying to get work. Now they come to me. My bookings tripled in the first month on the platform.",
  },
  {
    name: "Coach Williams",
    role: "AAU Basketball Team",
    text: "We book creators through C1 for every tournament. The quality is consistent, pricing is transparent, and our players love the content for their recruiting profiles.",
  },
];

const faqItems = [
  {
    question: "What is C1 Productions?",
    answer:
      "C1 Productions is a marketplace that connects athletes, teams, and brands with talented sports content creators in their area. Think of it as the go-to platform for booking videographers, photographers, and editors who specialize in sports content.",
  },
  {
    question: "How does booking work?",
    answer:
      "Browse creator profiles, check out their portfolios and pricing, pick the one you like, and book them directly through the platform. You can filter by sport, location, style, and budget to find the perfect fit.",
  },
  {
    question: "How much does it cost to use C1?",
    answer:
      "Browsing and creating an account is completely free. Creators set their own prices, and C1 takes a small service fee on each booking to keep the platform running. You always see the total price upfront before you book.",
  },
  {
    question: "How do I become a creator on C1?",
    answer:
      "Join our waitlist and select 'Content Creator' as your role. When we launch, you will be able to create a profile, upload your portfolio, set your rates, and start getting discovered by athletes and teams in your area.",
  },
  {
    question: "What sports do you cover?",
    answer:
      "All of them. Basketball, football, soccer, baseball, track, volleyball, boxing, MMA, tennis, golf, and more. If there is a sport, there is a creator on C1 who can cover it.",
  },
  {
    question: "When does C1 launch?",
    answer:
      "We are currently in pre-launch. Join the waitlist to get early access and be the first to know when the platform goes live. Follow @c1.prod on Instagram for the latest updates.",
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

      {/* HERO */}
      <section className="relative bg-primary overflow-hidden min-h-[90vh] flex items-center">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-primary animate-gradient" />
        <div className="absolute inset-0 grid-pattern" />
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-secondary/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 relative z-10 w-full">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8 animate-fade-in-up">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-sm text-white/70 font-medium">
                The Future of Sports Content
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6 font-[var(--font-heading)] animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Book Top Sports{" "}
              <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
                Creators.
              </span>{" "}
              Instantly.
            </h1>

            <p className="text-lg sm:text-xl text-white/50 leading-relaxed mb-10 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              The marketplace connecting athletes, teams, and brands with the
              best sports content creators in your area. Browse portfolios,
              compare pricing, and book in minutes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <Link
                href="/#for-athletes"
                className="inline-flex items-center justify-center bg-gradient-to-r from-accent to-accent-dark hover:from-accent-light hover:to-accent text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all shadow-lg hover:shadow-accent/25 hover:shadow-xl"
              >
                Find a Creator
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/#for-creators"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all border border-white/10 hover:border-white/20"
              >
                List Your Services
              </Link>
            </div>

            {/* Social proof strip */}
            <div className="flex flex-wrap items-center justify-center gap-8 mt-14 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
              {[
                { value: "50+", label: "Creators" },
                { value: "500+", label: "Athletes Trust Us" },
                { value: "3 min", label: "Avg. Booking Time" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-white font-[var(--font-heading)]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/40 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-surface-dark py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-[var(--font-heading)] mt-2">
              Three Steps to Amazing Content
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative bg-white/5 rounded-2xl p-8 border border-white/10 hover:border-accent/30 transition-all duration-300 group"
              >
                <div className="text-5xl font-black text-white/5 font-[var(--font-heading)] absolute top-4 right-6 group-hover:text-accent/10 transition-colors">
                  {step.number}
                </div>
                <div className="text-accent mb-5">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-white font-[var(--font-heading)] mb-3">
                  {step.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOR ATHLETES */}
      <section id="for-athletes" className="bg-primary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                For Athletes
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white font-[var(--font-heading)] mt-2 mb-6">
                Find Your Perfect Creator
              </h2>
              <p className="text-white/50 leading-relaxed mb-8">
                Stop scrolling through DMs and hoping for the best. C1 gives you
                a curated marketplace of verified sports content creators, all in
                one place.
              </p>
              <ul className="space-y-4 mb-8">
                {athleteFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                      <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-white/70">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/#waitlist"
                className="inline-flex items-center bg-gradient-to-r from-accent to-accent-dark hover:from-accent-light hover:to-accent text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-md hover:shadow-accent/25"
              >
                Get Early Access
              </Link>
            </div>

            {/* Mock UI Card */}
            <div className="bg-surface-dark rounded-2xl border border-white/10 p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-accent" />
                <div className="w-3 h-3 rounded-full bg-accent-secondary" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
              </div>
              <div className="bg-white/5 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-white text-sm font-medium">Search creators</div>
                    <div className="text-white/30 text-xs">Basketball, Los Angeles</div>
                  </div>
                </div>
              </div>
              {[
                { name: "Alex Rivera", specialty: "Basketball Highlights", rating: "4.9", price: "$250" },
                { name: "Jordan Lee", specialty: "Training & Reels", rating: "5.0", price: "$300" },
                { name: "Sam Torres", specialty: "Event Coverage", rating: "4.8", price: "$400" },
              ].map((creator) => (
                <div key={creator.name} className="flex items-center gap-4 bg-white/5 rounded-lg p-4 mb-3 last:mb-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {creator.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white text-sm font-medium">{creator.name}</div>
                    <div className="text-white/40 text-xs">{creator.specialty}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-accent-secondary text-xs font-medium">{creator.rating} stars</div>
                    <div className="text-white text-sm font-semibold">{creator.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOR CREATORS */}
      <section id="for-creators" className="bg-surface-dark py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Mock UI Card */}
            <div className="bg-white/5 rounded-2xl border border-white/10 p-6 sm:p-8 order-2 lg:order-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-accent" />
                <div className="w-3 h-3 rounded-full bg-accent-secondary" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
              </div>
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-secondary mx-auto flex items-center justify-center text-white font-bold text-xl mb-3">
                  C
                </div>
                <div className="text-white font-semibold">Chris M.</div>
                <div className="text-white/40 text-xs">Sports Videographer</div>
                <div className="flex items-center justify-center gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-accent" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  ))}
                  <span className="text-white/50 text-xs ml-1">5.0 (47 reviews)</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {["Highlights", "Reels", "Events"].map((tag) => (
                  <div key={tag} className="bg-white/5 rounded-lg p-3 text-center">
                    <div className="text-white text-xs font-medium">{tag}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between bg-white/5 rounded-lg p-4">
                <div>
                  <div className="text-white/40 text-xs">This month</div>
                  <div className="text-white font-bold text-lg">$4,200</div>
                </div>
                <div>
                  <div className="text-white/40 text-xs">Bookings</div>
                  <div className="text-white font-bold text-lg">14</div>
                </div>
                <div>
                  <div className="text-white/40 text-xs">Rating</div>
                  <div className="text-accent font-bold text-lg">5.0</div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-accent-secondary font-semibold text-sm uppercase tracking-wider">
                For Creators
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white font-[var(--font-heading)] mt-2 mb-6">
                Grow Your Business
              </h2>
              <p className="text-white/50 leading-relaxed mb-8">
                Stop chasing clients. Let them come to you. Build your profile,
                showcase your best work, and get booked by athletes and teams who
                need exactly what you offer.
              </p>
              <ul className="space-y-4 mb-8">
                {creatorFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent-secondary/10 flex items-center justify-center shrink-0">
                      <svg className="w-3.5 h-3.5 text-accent-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-white/70">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/#waitlist"
                className="inline-flex items-center bg-gradient-to-r from-accent-secondary to-blue-500 hover:from-accent-secondary/80 hover:to-blue-400 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-md"
              >
                Start Creating
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section id="services" className="bg-primary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Content Types
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-[var(--font-heading)] mt-2">
              Every Type of Sports Content
            </h2>
            <p className="text-white/40 mt-3 max-w-xl mx-auto">
              From game day highlights to brand partnerships, find creators who
              specialize in exactly what you need.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {contentTypes.map((type) => (
              <div
                key={type.title}
                className="group relative bg-white/5 rounded-2xl p-8 border border-white/10 hover:border-accent/40 transition-all duration-300"
              >
                <div className="text-accent group-hover:text-accent-light transition-colors mb-5">
                  {type.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2 font-[var(--font-heading)]">
                  {type.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {type.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-surface-dark py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-[var(--font-heading)] mt-2">
              What People Are Saying
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white/5 rounded-2xl p-8 border border-white/10"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  ))}
                </div>
                <p className="text-white/60 leading-relaxed mb-6 text-sm">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-white/40">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent-dark" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-[var(--font-heading)] mb-4">
            Ready to Level Up Your Content?
          </h2>
          <p className="text-white/80 max-w-xl mx-auto mb-8">
            Whether you are an athlete looking for a creator or a creator looking
            for clients, C1 Productions is the platform built for you.
          </p>
          <Link
            href="/#waitlist"
            className="inline-flex items-center bg-white text-accent hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-xl"
          >
            Join the Waitlist
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-primary py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-[var(--font-heading)] mt-2">
              Frequently Asked Questions
            </h2>
          </div>
          <FAQAccordion items={faqItems} />
        </div>
      </section>

      {/* WAITLIST FORM */}
      <ContactForm />
    </>
  );
}
