import React from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import FounderCard from "../components/FounderCard";
import { ArrowUpRight, Bug, CheckCircle2, CreditCard, Database, KeyRound, Rocket, Wrench } from "lucide-react";

const fontHeadline = { fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif" };
const fontBody = { fontFamily: "var(--font-inter), 'Inter', sans-serif" };
const fontLabel = { fontFamily: "var(--font-geist-mono), 'Geist Mono', monospace" };

const url = "https://mr2labs.com/fix-vibe-coded-app";
const description =
    "Built an app with Lovable, Bolt, v0 or Cursor and it keeps breaking? We fix the code, security and deployment. From $3,000, with a fixed quote first.";

export const metadata = {
    title: "Fix Your Vibe-Coded App: Lovable, Bolt & Cursor",
    description,
    alternates: { canonical: url },
    openGraph: {
        title: "Fix Your Vibe-Coded App | Mr² Labs",
        description,
        url,
        siteName: "Mr² Labs",
        images: [{ url: "https://mr2labs.com/og/services.png", width: 1200, height: 630, alt: "Mr² Labs app rescue" }],
        type: "website",
    },
};

const problems = [
    { icon: KeyRound, title: "Login and access", desc: "Users can't sign in, or can see data that belongs to someone else." },
    { icon: Database, title: "Database", desc: "Missing access rules, slow queries, or data saved in the wrong shape." },
    { icon: CreditCard, title: "Payments", desc: "Someone pays and their account doesn't update, or webhooks fail silently." },
    { icon: Bug, title: "Fixes that break things", desc: "Every new prompt solves one bug and creates two more." },
    { icon: Rocket, title: "Deployment", desc: "It works in the builder but fails on your own domain." },
    { icon: Wrench, title: "Exposed keys", desc: "Secret API keys sitting in code that anyone can open in a browser." },
];

const steps = [
    { n: "01", title: "Show us the app", desc: "On a free 20-minute call you show us what works, what breaks and what matters most to your users." },
    { n: "02", title: "We review the code", desc: "You give us access to the code. We tell you in plain words what is safe to keep and what isn't." },
    { n: "03", title: "You get a fixed quote", desc: "A clear list of fixes and one price, agreed before any work starts." },
    { n: "04", title: "We fix it and hand it over", desc: "You own all the code, and you talk directly to the engineer who worked on it." },
];

const options = [
    { title: "Repair", when: "The structure is sound, but some parts are broken or unsafe.", points: ["Keep your current app and design", "Fix the listed bugs and security gaps", "Move it to a proper live setup"] },
    { title: "Rebuild the core", when: "Each fix breaks something else, or the data model is wrong.", points: ["Keep the screens and features users like", "Replace the backend, login and database", "Move your existing data across"] },
];

const faqs = [
    { q: "How much does it cost to fix a vibe-coded app?", a: "Projects start at $3,000. The final price depends on the size of the app, how many parts are broken and whether the core needs rebuilding. You get a fixed quote before any work starts." },
    { q: "Do I need to start again from scratch?", a: "Not always. If the structure is sound, we repair it. If the database or login is built the wrong way, rebuilding that part usually costs less than patching it again and again. We tell you which one applies after reviewing the code." },
    { q: "Which tools do you work with?", a: "Apps made with Lovable, Bolt, v0, Cursor and similar AI tools, as long as you can export or share the code. We work mainly with Next.js, React and Supabase." },
    { q: "How long does it take?", a: "It depends on what we find, so we give you a timeline together with the quote." },
    { q: "Can I keep using AI tools afterwards?", a: "Yes. You own the code and can keep building on it with any tool or developer you like." },
];

export default function FixVibeCodedAppPage() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    };
    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Vibe-coded app repair and rebuild",
        provider: { "@type": "Organization", name: "Mr² Labs", url: "https://mr2labs.com" },
        areaServed: "Worldwide",
        description,
        url,
        offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", minPrice: 3000, priceCurrency: "USD" } },
    };
    const cta = (
        <Link href="/book" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[var(--primary)] hover:bg-[#0055d4] text-white text-[11px] font-bold tracking-[0.15em] uppercase transition-colors" style={fontLabel}>
            Book a Free Call <ArrowUpRight size={14} />
        </Link>
    );
    const h2 = "text-3xl sm:text-4xl font-extrabold text-white text-center tracking-tight mb-12";
    const card = "rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6";

    return (
        <main className="min-h-screen bg-[#050505] text-[#e0e0e0] overflow-x-hidden">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
            <Navbar />

            <section className="relative pt-40 pb-20 px-5 sm:px-8">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[var(--primary)]/15 blur-[140px] rounded-full pointer-events-none" />
                <div className="relative max-w-4xl mx-auto text-center">
                    <p className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[var(--accent)] mb-6" style={fontLabel}>App Rescue, from $3,000</p>
                    <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.05] mb-6" style={fontHeadline}>
                        We fix your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]">vibe-coded app.</span>
                    </h1>
                    <p className="text-zinc-400 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10" style={fontBody}>
                        You built it with Lovable, Bolt, v0 or Cursor. Now it breaks, and more prompts don&rsquo;t help. We repair or rebuild it so real customers can use it, for a fixed price agreed first.
                    </p>
                    {cta}
                </div>
            </section>

            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-5xl mx-auto">
                    <h2 className={h2} style={fontHeadline}>What we fix</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {problems.map(({ icon: Icon, title, desc }) => (
                            <div key={title} className={card}>
                                <Icon className="text-[var(--primary)] mb-4" size={22} />
                                <h3 className="text-white font-bold mb-2" style={fontHeadline}>{title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed" style={fontBody}>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-5xl mx-auto">
                    <h2 className={h2} style={fontHeadline}>Repair or rebuild?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {options.map((o) => (
                            <div key={o.title} className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
                                <h3 className="text-2xl font-bold text-white mb-3" style={fontHeadline}>{o.title}</h3>
                                <p className="text-zinc-300 leading-relaxed mb-6" style={fontBody}>{o.when}</p>
                                <ul className="space-y-2 text-sm text-zinc-300" style={fontBody}>
                                    {o.points.map((x) => (
                                        <li key={x} className="flex gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />{x}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <p className="text-zinc-400 text-center mt-8" style={fontBody}>
                        Want the background first? Read <Link href="/blog/why-vibe-coded-saas-needs-rebuild" className="text-white underline underline-offset-4">why vibe-coded apps need a rebuild</Link>.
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

            <FounderCard heading="An engineer reads your code, not another prompt." />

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
