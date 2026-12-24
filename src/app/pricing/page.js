import React from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import FounderCard from "../components/FounderCard";
import { ArrowUpRight, CheckCircle2, Handshake, Wrench } from "lucide-react";

const fontHeadline = { fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif" };
const fontBody = { fontFamily: "var(--font-inter), 'Inter', sans-serif" };
const fontLabel = { fontFamily: "var(--font-geist-mono), 'Geist Mono', monospace" };

const description =
    "Clear starting prices for websites, 72-hour MVPs and AI automation from Mr² Labs. Fixed price agreed before we start, no hidden fees.";

export const metadata = {
    title: "Pricing: Websites, MVPs & AI Automation",
    description,
    alternates: { canonical: "https://mr2labs.com/pricing" },
    openGraph: {
        title: "Pricing | Mr² Labs",
        description,
        url: "https://mr2labs.com/pricing",
        siteName: "Mr² Labs",
        images: [{ url: "https://mr2labs.com/og/services.png", width: 1200, height: 630, alt: "Mr² Labs pricing" }],
        type: "website",
    },
};

const plans = [
    {
        name: "Business Website",
        price: 1500,
        for: "For businesses and studios that need a site that looks premium, loads fast and brings in inquiries.",
        timeline: "Timeline agreed on our call",
        features: [
            "Custom design, built in Next.js",
            "Multi-page site, designed mobile-first",
            "Contact or inquiry form + WhatsApp button",
            "SEO setup: metadata, sitemap, structured data",
            "Blog or portfolio section",
            "Hosting setup and launch",
        ],
        example: { label: "Example: Knight Graphics", href: "/case-studies/knight-graphics" },
    },
    {
        name: "72-Hour MVP Sprint",
        price: 2500,
        popular: true,
        for: "For founders who need a working product in front of real users, fast.",
        timeline: "Core product live in 72 hours",
        features: [
            "Scope call to cut your idea to its core",
            "Working web app on a live URL in 72 hours",
            "User login, database and admin panel",
            "Payments (Stripe or PayHere) if needed",
            "Daily progress updates",
            "You own 100% of the code",
        ],
        example: { label: "Example: GrabMe", href: "/case-studies/grabme" },
    },
    {
        name: "AI Automation",
        price: 2000,
        for: "For teams losing hours to repetitive work: lead handling, support, data entry, reporting.",
        timeline: "Timeline agreed on our call",
        features: [
            "Workflow review to find the biggest time savings",
            "Custom AI tool or chatbot (Claude, Gemini)",
            "Connected to your existing tools and data",
            "Simple dashboard for your team",
            "Handover and training",
            "Optional ongoing support",
        ],
        example: { label: "Example: BizFinder AI", href: "/#work" },
    },
];

const faqs = [
    { q: "Are these fixed prices?", a: "They are starting prices. After a free 20-minute call we send a fixed quote for your exact scope, and that is the price you pay. No hourly billing and no surprise invoices." },
    { q: "What makes a project cost more?", a: "Mostly the number of features and integrations: extra user roles, payment flows, third-party APIs, mobile apps or complex AI. We'll tell you exactly where the cost goes and what can wait for version two." },
    { q: "Can you really build an MVP in 72 hours?", a: "Yes, the core version. We agree a tight scope, then ship a working product to a live URL in 72 hours. Extra features follow in short sprints after you've tested it with real users." },
    { q: "Do you support the product after launch?", a: "Yes. We fix bugs, add features and help you scale. You talk directly to the engineer who built it." },
    { q: "I run an agency. Is there partner pricing?", a: "Yes. We work white-label at wholesale prices so you keep the margin, or pay a 20% referral fee if you send a client our way. See the white-label page for details." },
];

export default function PricingPage() {
    const offerSchema = {
        "@context": "https://schema.org",
        "@type": "OfferCatalog",
        name: "Mr² Labs services",
        url: "https://mr2labs.com/pricing",
        itemListElement: plans.map((p) => ({
            "@type": "Offer",
            name: p.name,
            description: p.for,
            priceSpecification: { "@type": "PriceSpecification", minPrice: p.price, priceCurrency: "USD" },
            seller: { "@type": "Organization", name: "Mr² Labs", url: "https://mr2labs.com" },
        })),
    };
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    };

    return (
        <main className="min-h-screen bg-[#050505] text-[#e0e0e0] overflow-x-hidden">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <Navbar />

            <section className="relative pt-40 pb-16 px-5 sm:px-8 text-center">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[var(--primary)]/15 blur-[140px] rounded-full pointer-events-none" />
                <div className="relative max-w-3xl mx-auto">
                    <p className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[var(--accent)] mb-6" style={fontLabel}>Pricing</p>
                    <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.05] mb-6" style={fontHeadline}>
                        Clear prices. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]">No surprises.</span>
                    </h1>
                    <p className="text-zinc-400 text-lg leading-relaxed" style={fontBody}>
                        Pick a starting point. After a free 20-minute call you get a fixed quote for your exact project, and that&rsquo;s what you pay.
                    </p>
                </div>
            </section>

            <section className="px-5 sm:px-8 pb-16">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {plans.map((p) => (
                        <div
                            key={p.name}
                            className={`relative flex flex-col rounded-3xl p-8 border ${p.popular ? "border-[var(--primary)]/50 bg-gradient-to-b from-[var(--primary)]/10 to-transparent lg:-translate-y-3" : "border-white/[0.08] bg-white/[0.02]"}`}
                        >
                            {p.popular && (
                                <span className="absolute -top-3 left-8 px-3 py-1 rounded-full bg-[var(--primary)] text-white text-[10px] font-bold uppercase tracking-[0.15em]" style={fontLabel}>Most popular</span>
                            )}
                            <h2 className="text-xl font-bold text-white mb-2" style={fontHeadline}>{p.name}</h2>
                            <p className="text-zinc-400 text-sm leading-relaxed mb-6 min-h-[60px]" style={fontBody}>{p.for}</p>
                            <div className="mb-1" style={fontHeadline}>
                                <span className="text-zinc-500 text-sm mr-1">from</span>
                                <span className="text-5xl font-extrabold text-white tracking-tight">${p.price.toLocaleString("en-US")}</span>
                            </div>
                            <p className="text-[11px] uppercase tracking-[0.15em] text-[var(--accent)] mb-6" style={fontLabel}>{p.timeline}</p>
                            <ul className="space-y-3 mb-8 flex-1">
                                {p.features.map((f) => (
                                    <li key={f} className="flex gap-2.5 text-sm text-zinc-300" style={fontBody}>
                                        <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> {f}
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href="/book"
                                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-[11px] font-bold tracking-[0.15em] uppercase transition-colors ${p.popular ? "bg-[var(--primary)] hover:bg-[#0055d4] text-white" : "border border-white/15 hover:bg-white/5 text-white"}`}
                                style={fontLabel}
                            >
                                Book a Free Call <ArrowUpRight size={14} />
                            </Link>
                            <Link href={p.example.href} className="text-center text-xs text-zinc-500 hover:text-white mt-4 underline underline-offset-4" style={fontBody}>
                                {p.example.label}
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            <section className="px-5 sm:px-8 pb-8">
                <Link href="/white-label" className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] p-6 transition-colors">
                    <Handshake className="text-[var(--accent)] shrink-0" size={26} />
                    <div className="flex-1">
                        <p className="text-white font-bold" style={fontHeadline}>Running an agency?</p>
                        <p className="text-zinc-400 text-sm" style={fontBody}>Get wholesale white-label pricing and keep the margin, or earn 20% for every client you refer.</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--primary)]" style={fontLabel}>Partner options <ArrowUpRight size={13} /></span>
                </Link>
                <Link href="/fix-vibe-coded-app" className="max-w-6xl mx-auto mt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] p-6 transition-colors">
                    <Wrench className="text-[var(--accent)] shrink-0" size={26} />
                    <div className="flex-1">
                        <p className="text-white font-bold" style={fontHeadline}>Built an app with AI and it keeps breaking?</p>
                        <p className="text-zinc-400 text-sm" style={fontBody}>We repair or rebuild apps made with Lovable, Bolt, v0 or Cursor. From $3,000.</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--primary)]" style={fontLabel}>App rescue <ArrowUpRight size={13} /></span>
                </Link>
            </section>

            <FounderCard heading="Not sure which fits? Let's talk it through." />

            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white text-center tracking-tight mb-10" style={fontHeadline}>Pricing questions</h2>
                    <div className="space-y-3">
                        {faqs.map((f) => (
                            <details key={f.q} className="group rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 open:bg-white/[0.04]">
                                <summary className="cursor-pointer list-none flex justify-between items-center gap-4 text-white font-semibold" style={fontHeadline}>
                                    {f.q}
                                    <span className="text-[var(--primary)] text-xl group-open:rotate-45 transition-transform">+</span>
                                </summary>
                                <p className="text-zinc-400 leading-relaxed mt-4" style={fontBody}>{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
