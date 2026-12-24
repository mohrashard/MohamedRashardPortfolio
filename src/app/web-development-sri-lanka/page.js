import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import FounderCard from "../components/FounderCard";
import { knightGraphics } from "@/lib/partners";
import { ArrowUpRight, CalendarCheck, CheckCircle2, CreditCard, Languages, LayoutTemplate, MessageCircle, Search, ShoppingCart, Smartphone, SquarePen, Workflow } from "lucide-react";

const fontHeadline = { fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif" };
const fontBody = { fontFamily: "var(--font-inter), 'Inter', sans-serif" };
const fontLabel = { fontFamily: "var(--font-geist-mono), 'Geist Mono', monospace" };

const url = "https://mr2labs.com/web-development-sri-lanka";
const description =
    "Custom websites, online stores and booking systems, built in Colombo by the engineer you talk to. From $1,500, with a fixed quote before work starts.";

export const metadata = {
    title: "Web Development Company in Colombo, Sri Lanka",
    description,
    alternates: { canonical: url },
    openGraph: {
        title: "Web Development Company in Colombo, Sri Lanka | Mr² Labs",
        description,
        url,
        siteName: "Mr² Labs",
        images: [{ url: "https://mr2labs.com/og/services.png", width: 1200, height: 630, alt: "Mr² Labs web development in Sri Lanka" }],
        type: "website",
    },
};

const builds = [
    { icon: LayoutTemplate, title: "Business websites", desc: "A multi-page site that explains what you do, shows your work and brings in inquiries." },
    { icon: ShoppingCart, title: "Online stores", desc: "Products, cart and card payments, with an admin panel for stock, orders and coupons." },
    { icon: CalendarCheck, title: "Booking systems", desc: "Customers pick a service, book and pay online. You manage it all from one dashboard." },
    { icon: Workflow, title: "Web apps and portals", desc: "Customer logins, dashboards and internal tools, for work that has outgrown spreadsheets." },
];

const localNeeds = [
    { icon: CreditCard, title: "PayHere payments", desc: "We have connected PayHere for a Sri Lankan business and Stripe for an overseas one." },
    { icon: MessageCircle, title: "WhatsApp contact", desc: "One tap from any page opens a chat, for customers who would rather message than fill in a form." },
    { icon: Languages, title: "Sinhala, Tamil and English", desc: "Our education app, Ignite Ed, works in all three. We can plan your site the same way." },
    { icon: Smartphone, title: "Phones first", desc: "We design for a small screen first, then for a desktop." },
    { icon: Search, title: "Ready for Google", desc: "Page titles, sitemap and structured data are part of the build. Nobody can honestly promise you first place." },
    { icon: SquarePen, title: "Easy to update", desc: "Stores and booking systems come with an admin panel, so you can change prices and products yourself." },
];

const otherProjects = [
    {
        title: "Tour booking platform",
        label: "Sri Lankan tour operator",
        desc: "International travellers browse tours, see prices in their own currency, then book and pay through PayHere. The owner runs everything from an 8-module admin panel.",
    },
    {
        title: "Grocery online store",
        label: "Overseas halal retailer",
        desc: "A full store with search, cart and Stripe card payments, plus an admin dashboard for products, orders, customers and coupons.",
    },
];

const fit = [
    { title: "We are a good fit if", points: ["Your website needs to win customers, not just exist", "You need payments, bookings, logins or an admin panel", "You want to talk to the person writing the code"] },
    { title: "Choose a cheaper option if", points: ["You need a simple one-page site on a small budget", "A ready-made template already does what you need", "You are still testing whether anyone wants the business"] },
];

const steps = [
    { n: "01", title: "Free call", desc: "20 minutes on video. Tell us what your business does and what the website should achieve." },
    { n: "02", title: "Fixed quote", desc: "You get a clear list of what we will build, one price and a timeline, before any work starts." },
    { n: "03", title: "Design and build", desc: "You talk directly to the engineer building your site, not to an account manager." },
    { n: "04", title: "Launch and handover", desc: "We set up hosting and put the site live. You own the code." },
];

const faqs = [
    { q: "How much does a website cost?", a: "Our business websites start at $1,500. Online stores and booking systems usually cost more, because they need payments and an admin panel. After a free call you get a fixed quote for your exact project." },
    { q: "How long does it take to build a website?", a: "The Knight Graphics website took about two weeks from start to launch. Bigger projects take longer, so we agree the timeline with you before we begin." },
    { q: "Can you add PayHere to my website?", a: "Yes. We built a tour booking platform for a Sri Lankan operator that takes payments through PayHere. You will need your own PayHere merchant account." },
    { q: "Do you only work with companies in Colombo?", a: "No. We are based in Colombo and work online, so we can build for businesses anywhere in Sri Lanka or overseas." },
    { q: "Will my website be on the first page of Google?", a: "We build the site so Google can read and understand it, but no one can guarantee a position. That also depends on your competitors, your content and who links to you." },
    { q: "Who owns the website?", a: "You do. You own the code, and you can move it to another developer whenever you like." },
];

export default function WebDevelopmentSriLankaPage() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    };
    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Web development in Sri Lanka",
        serviceType: "Web development",
        provider: { "@type": "Organization", name: "Mr² Labs", url: "https://mr2labs.com" },
        areaServed: { "@type": "Country", name: "Sri Lanka" },
        description,
        url,
        offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", minPrice: 1500, priceCurrency: "USD" } },
    };
    const cta = (
        <Link href="/book" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[var(--primary)] hover:bg-[#0055d4] text-white text-[11px] font-bold tracking-[0.15em] uppercase transition-colors" style={fontLabel}>
            Book a Free Call <ArrowUpRight size={14} />
        </Link>
    );
    const h2 = "text-3xl sm:text-4xl font-extrabold text-white text-center tracking-tight mb-12";
    const card = "rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6";
    const link = "text-white underline underline-offset-4";

    return (
        <main className="min-h-screen bg-[#050505] text-[#e0e0e0] overflow-x-hidden">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
            <Navbar />

            <section className="relative pt-40 pb-20 px-5 sm:px-8">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[var(--primary)]/15 blur-[140px] rounded-full pointer-events-none" />
                <div className="relative max-w-4xl mx-auto text-center">
                    <p className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[var(--accent)] mb-6" style={fontLabel}>Websites, from $1,500</p>
                    <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.05] mb-6" style={fontHeadline}>
                        Web development <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]">in Sri Lanka</span>
                    </h1>
                    <p className="text-zinc-400 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10" style={fontBody}>
                        Mr² Labs is a small web development company in Colombo. We build websites, online stores and booking systems, and you agree a fixed price before we start.
                    </p>
                    {cta}
                </div>
            </section>

            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-5xl mx-auto">
                    <h2 className={h2} style={fontHeadline}>What we build</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {builds.map(({ icon: Icon, title, desc }) => (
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
                    <h2 className={h2} style={fontHeadline}>Websites we have built</h2>
                    <div className="rounded-3xl border border-white/10 bg-white/[0.02] overflow-hidden mb-6">
                        <Image src={knightGraphics.screenshot} alt="Knight Graphics website homepage, built by Mr² Labs" width={1536} height={695} sizes="(max-width: 1024px) 100vw, 1024px" className="w-full h-auto" />
                        <div className="p-6 sm:p-8">
                            <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--accent)] mb-3" style={fontLabel}>Creative studio, Colombo</p>
                            <h3 className="text-2xl font-bold text-white mb-3" style={fontHeadline}>Knight Graphics</h3>
                            <p className="text-zinc-400 leading-relaxed mb-5" style={fontBody}>
                                A portfolio, blog, inquiry form and WhatsApp contact, live in about two weeks. They then asked us to build websites for their own clients.
                            </p>
                            <Link href="/case-studies/knight-graphics" className={link} style={fontBody}>Read the Knight Graphics case study</Link>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {otherProjects.map((p) => (
                            <div key={p.title} className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
                                <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--accent)] mb-3" style={fontLabel}>{p.label}</p>
                                <h3 className="text-xl font-bold text-white mb-3" style={fontHeadline}>{p.title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed" style={fontBody}>{p.desc}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-zinc-500 text-sm text-center mt-6" style={fontBody}>The store and the booking platform were built for clients of Knight Graphics, so we keep the business names private.</p>
                </div>
            </section>

            <section className="px-5 sm:px-8 pb-24">
                <div className="max-w-5xl mx-auto">
                    <h2 className={h2} style={fontHeadline}>Made for how Sri Lanka buys</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {localNeeds.map(({ icon: Icon, title, desc }) => (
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
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white text-center tracking-tight mb-4" style={fontHeadline}>Is $1,500 right for you?</h2>
                    <p className="text-zinc-400 text-center max-w-2xl mx-auto mb-12" style={fontBody}>You can get a cheaper website in Sri Lanka, and sometimes you should. Here is how to decide.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {fit.map((o) => (
                            <div key={o.title} className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
                                <h3 className="text-xl font-bold text-white mb-5" style={fontHeadline}>{o.title}</h3>
                                <ul className="space-y-3 text-sm text-zinc-300" style={fontBody}>
                                    {o.points.map((x) => (
                                        <li key={x} className="flex gap-2"><CheckCircle2 size={16} className="text-[var(--primary)] shrink-0 mt-0.5" />{x}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <p className="text-zinc-400 text-center mt-8" style={fontBody}>
                        See <Link href="/pricing" className={link}>what each price includes</Link>, or read about our <Link href="/services" className={link}>other services</Link>.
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

            <FounderCard heading="You talk to the person who builds it." />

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
