import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import FounderCard from "../components/FounderCard";
import {
    ArrowRight, ArrowUpRight, EyeOff, Handshake, ShoppingCart, CalendarCheck, Globe, Rocket, Bot, LayoutDashboard,
    CheckCircle2, Quote,
} from "lucide-react";
import { knightGraphics, knightGraphicsTestimonial, whiteLabelProjects } from "@/lib/partners";

const fontHeadline = { fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif" };
const fontBody = { fontFamily: "var(--font-inter), 'Inter', sans-serif" };
const fontLabel = { fontFamily: "var(--font-geist-mono), 'Geist Mono', monospace" };

const description =
    "White-label Next.js, web and app development for agencies. We build websites, online stores, booking systems and apps under your brand. You keep the client and margin.";

export const metadata = {
    title: "White-Label Next.js & Web Development for Agencies",
    description,
    alternates: { canonical: "https://mr2labs.com/white-label" },
    openGraph: {
        title: "White-Label Next.js & Web Development for Agencies | Mr² Labs",
        description,
        url: "https://mr2labs.com/white-label",
        siteName: "Mr² Labs",
        images: [{ url: "https://mr2labs.com/og/services.png", width: 1200, height: 630, alt: "Mr² Labs white-label development" }],
        type: "website",
    },
};

const builds = [
    { icon: Globe, title: "Business Websites", desc: "Fast, animated Next.js sites that rank and convert." },
    { icon: ShoppingCart, title: "Online Stores", desc: "Product catalogues, carts and card payments (Stripe, PayHere)." },
    { icon: CalendarCheck, title: "Booking Systems", desc: "Tours, appointments and reservations with online payment." },
    { icon: LayoutDashboard, title: "Admin Dashboards", desc: "So your client can update products, bookings and content themselves." },
    { icon: Rocket, title: "Web Apps & MVPs", desc: "Custom SaaS and marketplace products, core version live in 72 hours." },
    { icon: Bot, title: "AI Automations", desc: "Chatbots, lead qualification and workflow automation with Claude and Gemini." },
];

const steps = [
    { n: "01", title: "You send the brief", desc: "Share what your client needs, plus any designs. If you don't have designs yet, we can work from your brand guidelines." },
    { n: "02", title: "We send a fixed quote", desc: "A clear scope and a fixed price, so you can add your margin and quote your client with confidence." },
    { n: "03", title: "We build, you review", desc: "You get a private staging link to review progress. Your client only ever sees your agency." },
    { n: "04", title: "You deliver under your brand", desc: "We hand over and stay on hand for fixes and future changes, still behind the scenes." },
];

const faqs = [
    { q: "Do you do white-label Next.js development?", a: "Yes. We build Next.js websites, online stores and booking platforms that agencies deliver under their own brand, for a fixed quote." },
    { q: "Will my client know you built it?", a: "No. We work entirely under your agency's name, never contact your client directly unless you ask us to, and we're happy to sign an NDA." },
    { q: "How does the white-label pricing work?", a: "We give you a fixed wholesale price. You set whatever price you like for your client and keep the difference. For example, we quote $5,000, you charge $8,000, and the $3,000 margin is yours." },
    { q: "How does the referral option work?", a: "If you'd rather not manage the project, introduce the client to us. We quote, build and support it directly, and you earn a 20% referral fee on the project value. A $5,000 project pays you $1,000." },
    { q: "Who talks to the client?", a: "You do. We can also join calls as part of your team if you want technical backup in the room." },
    { q: "Who owns the code?", a: "Your client (or your agency, depending on your contract with them) owns the code and everything we build once the project is paid." },
    { q: "What if my agency is overseas?", a: "We're in Colombo (UTC+5:30) and already work with clients abroad. We work async with daily updates, so time zones don't slow projects down." },
];

export default function WhiteLabelPage() {
    const t = knightGraphicsTestimonial;

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    };
    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "White-label web and app development for agencies",
        provider: { "@type": "Organization", name: "Mr² Labs", url: "https://mr2labs.com" },
        areaServed: "Worldwide",
        description,
        url: "https://mr2labs.com/white-label",
    };

    return (
        <main className="min-h-screen bg-[#050505] text-[#e0e0e0] overflow-x-hidden">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
            <Navbar />

            {/* HERO */}
            <section className="relative pt-40 pb-20 px-5 sm:px-8">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[var(--primary)]/15 blur-[140px] rounded-full pointer-events-none" />
                <div className="relative max-w-4xl mx-auto text-center">
                    <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-[10px] tracking-[0.25em] uppercase font-semibold text-zinc-300 mb-8" style={fontLabel}>
                        <Handshake size={12} className="text-[var(--accent)]" /> For Design, Branding &amp; Marketing Agencies
                    </p>
                    <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.05] mb-6" style={fontHeadline}>
                        Your invisible <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]">development team.</span>
                    </h1>
                    <p className="text-zinc-400 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10" style={fontBody}>
                        Your clients keep asking for websites, online stores and apps. We build them under your brand. You keep the client, the credit and the margin.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Link href="/book" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[var(--primary)] hover:bg-[#0055d4] text-white text-[11px] font-bold tracking-[0.15em] uppercase transition-colors" style={fontLabel}>
                            Book a Partner Call <ArrowUpRight size={14} />
                        </Link>
                        <Link href="/case-studies/knight-graphics" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-white/10 hover:bg-white/5 text-white text-[11px] font-bold tracking-[0.15em] uppercase transition-colors" style={fontLabel}>
                            See a Partner Case Study
                        </Link>
                    </div>
                </div>
            </section>

            {/* TWO MODELS */}
            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white text-center tracking-tight mb-4" style={fontHeadline}>Two ways to partner</h2>
                    <p className="text-zinc-400 text-center mb-12 max-w-xl mx-auto" style={fontBody}>Pick per project. Some agencies use both.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-3xl border border-[var(--primary)]/30 bg-gradient-to-b from-[var(--primary)]/10 to-transparent p-8 sm:p-10">
                            <div className="flex items-center gap-3 mb-5">
                                <EyeOff className="text-[var(--accent)]" size={22} />
                                <h3 className="text-2xl font-bold text-white" style={fontHeadline}>White-Label</h3>
                            </div>
                            <p className="text-zinc-300 leading-relaxed mb-6" style={fontBody}>
                                We quote you a fixed wholesale price. You set your own price and keep the difference. Your client never hears our name.
                            </p>
                            <div className="rounded-2xl bg-black/40 border border-white/10 p-5 mb-6" style={fontBody}>
                                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-3" style={fontLabel}>Example</p>
                                <div className="flex justify-between text-sm text-zinc-400 mb-1.5"><span>We quote you</span><span className="text-white font-semibold">$5,000</span></div>
                                <div className="flex justify-between text-sm text-zinc-400 mb-3"><span>You charge your client</span><span className="text-white font-semibold">$8,000</span></div>
                                <div className="flex justify-between text-sm border-t border-white/10 pt-3"><span className="text-zinc-300">Your margin</span><span className="text-emerald-400 font-bold">$3,000</span></div>
                            </div>
                            <ul className="space-y-2 text-sm text-zinc-300" style={fontBody}>
                                {["You own the client relationship", "Delivered under your brand, NDA on request", "You decide your markup"].map((x) => (
                                    <li key={x} className="flex gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />{x}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 sm:p-10">
                            <div className="flex items-center gap-3 mb-5">
                                <Handshake className="text-[var(--accent)]" size={22} />
                                <h3 className="text-2xl font-bold text-white" style={fontHeadline}>Referral</h3>
                            </div>
                            <p className="text-zinc-300 leading-relaxed mb-6" style={fontBody}>
                                Don&rsquo;t want to manage the build? Introduce your client to us. We handle the project end to end, and you earn a referral fee.
                            </p>
                            <div className="rounded-2xl bg-black/40 border border-white/10 p-5 mb-6" style={fontBody}>
                                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-3" style={fontLabel}>Example</p>
                                <div className="flex justify-between text-sm text-zinc-400 mb-3"><span>Project value</span><span className="text-white font-semibold">$5,000</span></div>
                                <div className="flex justify-between text-sm border-t border-white/10 pt-3"><span className="text-zinc-300">Your 20% referral fee</span><span className="text-emerald-400 font-bold">$1,000</span></div>
                            </div>
                            <ul className="space-y-2 text-sm text-zinc-300" style={fontBody}>
                                {["Zero project management on your side", "20% of the project value, paid to you", "Your client gets a dedicated engineer"].map((x) => (
                                    <li key={x} className="flex gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />{x}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* WHAT WE BUILD */}
            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white text-center tracking-tight mb-12" style={fontHeadline}>What we build for your clients</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {builds.map(({ icon: Icon, title, desc }) => (
                            <div key={title} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
                                <Icon className="text-[var(--primary)] mb-4" size={22} />
                                <h3 className="text-white font-bold mb-2" style={fontHeadline}>{title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed" style={fontBody}>{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* NEXT.JS */}
            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white text-center tracking-tight mb-8" style={fontHeadline}>White-label Next.js development</h2>
                    <div className="space-y-4 text-zinc-400 leading-relaxed" style={fontBody}>
                        <p>
                            We build Next.js websites, online stores and booking platforms that your agency delivers under its own brand. You send the brief, we quote a fixed price, and you review progress on a private staging link.
                        </p>
                        <p>
                            Both platforms we have built for Knight Graphics&rsquo; clients run on Next.js and Supabase. The online grocery store takes card payments through Stripe and has an admin dashboard for products, orders and customers. The tour booking platform takes payments through PayHere, converts currencies live for overseas visitors and has an 8-module admin panel.
                        </p>
                    </div>
                </div>
            </section>

            {/* PROOF */}
            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-5xl mx-auto rounded-3xl border border-white/10 bg-gradient-to-br from-[#0A0A0A] to-[#111] p-8 sm:p-12">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-11 h-11 rounded-lg bg-black border border-white/10 p-1">
                            <Image src={knightGraphics.logo} alt="Knight Graphics logo" width={44} height={44} className="w-full h-full object-contain" />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500" style={fontLabel}>Partner in action</p>
                            <h2 className="text-2xl font-bold text-white" style={fontHeadline}>Knight Graphics, Colombo</h2>
                        </div>
                    </div>
                    <p className="text-zinc-400 leading-relaxed mb-8 max-w-3xl" style={fontBody}>
                        We built the Knight Graphics website, then became their development team. Since then we&rsquo;ve built two client platforms for them, delivered under their brand:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                        {whiteLabelProjects.map((p) => (
                            <div key={p.id} className="rounded-2xl border border-white/[0.07] bg-black/30 p-6">
                                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] mb-2" style={fontLabel}>{p.industry}</p>
                                <h3 className="text-white font-bold mb-2" style={fontHeadline}>{p.title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed" style={fontBody}>{p.summary}</p>
                            </div>
                        ))}
                    </div>
                    <figure className="border-t border-white/10 pt-8">
                        <Quote className="text-white/10 mb-3" size={28} />
                        <blockquote className="text-zinc-200 text-lg leading-relaxed mb-6" style={fontBody}>&ldquo;{t.quote}&rdquo;</blockquote>
                        <figcaption className="flex items-center gap-4">
                            <Image src={t.photo} alt={t.name} width={52} height={52} className="rounded-full object-cover object-top border border-white/10" style={{ width: 52, height: 52 }} />
                            <div>
                                <div className="text-white font-bold text-sm">{t.name}</div>
                                <div className="text-zinc-500 text-xs">{t.role}</div>
                            </div>
                            <Link href="/case-studies/knight-graphics" className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--primary)] hover:text-[var(--accent)]" style={fontLabel}>
                                Full case study <ArrowRight size={12} />
                            </Link>
                        </figcaption>
                    </figure>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white text-center tracking-tight mb-12" style={fontHeadline}>How it works</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {steps.map((s) => (
                            <div key={s.n} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
                                <p className="text-[var(--primary)] font-bold mb-3" style={fontLabel}>{s.n}</p>
                                <h3 className="text-white font-bold mb-2" style={fontHeadline}>{s.title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed" style={fontBody}>{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <FounderCard heading="Your agency gets a senior engineer, not a ticket queue." />

            {/* FAQ */}
            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white text-center tracking-tight mb-10" style={fontHeadline}>Questions agencies ask</h2>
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
                    <div className="text-center mt-12">
                        <Link href="/book" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[var(--primary)] hover:bg-[#0055d4] text-white text-[11px] font-bold tracking-[0.15em] uppercase transition-colors" style={fontLabel}>
                            Book a Partner Call <ArrowUpRight size={14} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
