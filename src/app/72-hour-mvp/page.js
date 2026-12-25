import React from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import FounderCard from "../components/FounderCard";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";

const fontHeadline = { fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif" };
const fontBody = { fontFamily: "var(--font-inter), 'Inter', sans-serif" };
const fontLabel = { fontFamily: "var(--font-geist-mono), 'Geist Mono', monospace" };

const url = "https://mr2labs.com/72-hour-mvp";
const description =
    "A working web app on a live URL in 72 hours, from $2,500 at a fixed price. See what fits in the sprint, what waits for version two, and a real example.";

export const metadata = {
    title: "72-Hour MVP: What You Get, Cost & Example",
    description,
    alternates: { canonical: url },
    openGraph: {
        title: "72-Hour MVP Sprint | Mr² Labs",
        description,
        url,
        siteName: "Mr² Labs",
        images: [{ url: "https://mr2labs.com/og/services.png", width: 1200, height: 630, alt: "Mr² Labs 72-hour MVP sprint" }],
        type: "website",
    },
};

// Scope and price must match the 72-Hour MVP Sprint plan in ../pricing/page.js.
const included = [
    "Scope call to cut your idea to its core",
    "Working web app on a live URL",
    "User login, database and admin panel",
    "Payments (Stripe or PayHere) if needed",
    "Daily progress updates",
    "You own 100% of the code",
];

const later = [
    "Extra user roles",
    "Extra third-party integrations",
    "Native mobile apps",
    "Complex AI features",
];

const timeline = [
    { n: "Hours 0-24", title: "Core architecture", desc: "Designed the database around a flat subscription for workers, then put the base web app online." },
    { n: "Hours 24-48", title: "Search and dashboard", desc: "Built the customer search, which needs no login, and the dashboard where workers manage leads and jobs." },
    { n: "Hours 48-72", title: "Admin and launch", desc: "Finished the admin panel, connected subscriptions and went live." },
];

const steps = [
    { n: "01", title: "Free 20-minute call", desc: "Tell us who the product is for and the one thing it must do." },
    { n: "02", title: "Tight scope, fixed quote", desc: "We agree what goes in the first version and one price, before any work starts." },
    { n: "03", title: "72-hour sprint", desc: "We build and send daily updates. You talk directly to the engineer building it." },
    { n: "04", title: "Test, then extend", desc: "You put it in front of real users. Extra features follow in short sprints." },
];

const faqs = [
    { q: "Can you really build an MVP in 72 hours?", a: "Yes, the core version. We agree a tight scope, then ship a working product to a live URL in 72 hours. Extra features follow in short sprints after you've tested it with real users." },
    { q: "How much does a 72-hour MVP cost?", a: "It starts at $2,500. After a free 20-minute call we send a fixed quote for your exact scope, and that is the price you pay." },
    { q: "Is it a prototype or a real product?", a: "A real web app on a live URL, with login, a database and an admin panel. It is a first version, so it does a few things properly instead of everything at once." },
    { q: "What if my idea is too big for 72 hours?", a: "Then we cut it down. On the call we work out which part proves the idea, build that first and tell you what can wait for version two." },
    { q: "Who owns the code?", a: "You do, 100% of it." },
];

export default function SeventyTwoHourMvpPage() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    };
    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "72-hour MVP development",
        provider: { "@type": "Organization", name: "Mr² Labs", url: "https://mr2labs.com" },
        areaServed: "Worldwide",
        description,
        url,
        offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", minPrice: 2500, priceCurrency: "USD" } },
    };
    const cta = (
        <Link href="/book" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[var(--primary)] hover:bg-[#0055d4] text-white text-[11px] font-bold tracking-[0.15em] uppercase transition-colors" style={fontLabel}>
            Book a Free Call <ArrowUpRight size={14} />
        </Link>
    );
    const h2 = "text-3xl sm:text-4xl font-extrabold text-white text-center tracking-tight mb-12";
    const card = "rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6";
    const textLink = "text-white underline underline-offset-4";

    return (
        <main className="min-h-screen bg-[#050505] text-[#e0e0e0] overflow-x-hidden">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
            <Navbar />

            <section className="relative pt-40 pb-20 px-5 sm:px-8">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[var(--primary)]/15 blur-[140px] rounded-full pointer-events-none" />
                <div className="relative max-w-4xl mx-auto text-center">
                    <p className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[var(--accent)] mb-6" style={fontLabel}>MVP Sprint, from $2,500</p>
                    <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.05] mb-6" style={fontHeadline}>
                        Your MVP, live in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]">72 hours.</span>
                    </h1>
                    <p className="text-zinc-400 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10" style={fontBody}>
                        A 72-hour MVP is the core version of your product, working on a live URL within three days. We agree a tight scope and a fixed price first, so you can test it with real users.
                    </p>
                    {cta}
                </div>
            </section>

            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-5xl mx-auto">
                    <h2 className={h2} style={fontHeadline}>What fits in 72 hours</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-3xl border border-[var(--primary)]/30 bg-gradient-to-b from-[var(--primary)]/10 to-transparent p-8">
                            <h3 className="text-2xl font-bold text-white mb-6" style={fontHeadline}>In the sprint</h3>
                            <ul className="space-y-3 text-sm text-zinc-300" style={fontBody}>
                                {included.map((x) => (
                                    <li key={x} className="flex gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />{x}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
                            <h3 className="text-2xl font-bold text-white mb-6" style={fontHeadline}>Usually waits for version two</h3>
                            <ul className="space-y-3 text-sm text-zinc-300 mb-6" style={fontBody}>
                                {later.map((x) => (
                                    <li key={x} className="flex gap-2"><Clock size={16} className="text-zinc-500 shrink-0 mt-0.5" />{x}</li>
                                ))}
                            </ul>
                            <p className="text-zinc-400 text-sm leading-relaxed" style={fontBody}>These add the most time and cost. If your idea can&rsquo;t be tested without one of them, tell us on the call and we&rsquo;ll scope it honestly.</p>
                        </div>
                    </div>
                    <p className="text-zinc-400 text-center mt-8" style={fontBody}>
                        Compare all plans on the <Link href="/pricing" className={textLink}>pricing page</Link>, or check your idea with the <Link href="/cost-to-build" className={textLink}>app cost estimator</Link>.
                    </p>
                </div>
            </section>

            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white text-center tracking-tight mb-4" style={fontHeadline}>A real example: GrabMe</h2>
                    <p className="text-zinc-400 text-center leading-relaxed mb-12 max-w-2xl mx-auto" style={fontBody}>
                        GrabMe is our own product, a marketplace where people in Sri Lanka find electricians, plumbers and other technicians. This is how its three days went.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {timeline.map((s) => (
                            <div key={s.n} className={card}>
                                <p className="text-[var(--primary)] font-bold mb-3" style={fontLabel}>{s.n}</p>
                                <h3 className="text-white font-bold mb-2" style={fontHeadline}>{s.title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed" style={fontBody}>{s.desc}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-zinc-400 text-center mt-8" style={fontBody}>
                        Read the <Link href="/case-studies/grabme" className={textLink}>full GrabMe case study</Link>.
                    </p>
                </div>
            </section>

            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-5xl mx-auto">
                    <h2 className={h2} style={fontHeadline}>How it works</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {steps.map((s) => (
                            <div key={s.n} className={card}>
                                <p className="text-[var(--primary)] font-bold mb-3" style={fontLabel}>{s.n}</p>
                                <h3 className="text-white font-bold mb-2" style={fontHeadline}>{s.title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed" style={fontBody}>{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <FounderCard heading="You talk to the engineer who builds it." />

            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-3xl mx-auto">
                    <h2 className={h2} style={fontHeadline}>Common questions</h2>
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
                    <div className="text-center mt-12">{cta}</div>
                </div>
            </section>
        </main>
    );
}
