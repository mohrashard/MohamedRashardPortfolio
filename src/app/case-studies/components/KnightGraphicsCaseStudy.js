import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import ScrollObserver from '../../services/ScrollObserver';
import AvailabilityBadge from '../../components/AvailabilityBadge';
import {
    AlertCircle, Lightbulb, LayoutGrid, Newspaper, MessageCircle, Sparkles, Search, Send,
    ArrowRight, ArrowUpRight, Lock, Quote, CheckCircle2,
} from 'lucide-react';
import { knightGraphics, knightGraphicsTestimonial, whiteLabelProjects } from '@/lib/partners';

const siteFeatures = [
    { icon: LayoutGrid, title: 'Portfolio & Case Studies', desc: 'A filterable portfolio with a dedicated page for every project, so prospects can see the work in depth.' },
    { icon: Sparkles, title: 'Motion That Feels Premium', desc: 'GSAP scroll animations and Three.js 3D elements, tuned to stay smooth on phones.' },
    { icon: Newspaper, title: 'SEO Blog', desc: 'Long-form articles targeting the searches their clients actually make, like brand identity costs in Sri Lanka.' },
    { icon: Send, title: 'Project Inquiry Flow', desc: 'A guided inquiry form so new leads arrive with their budget and timeline already filled in.' },
    { icon: MessageCircle, title: 'WhatsApp Contact', desc: 'One-tap WhatsApp from every page, because that is how most of their clients prefer to talk.' },
    { icon: Search, title: 'Built to Be Found', desc: 'Structured data, fast page loads and an llms.txt file so both Google and AI assistants understand the studio.' },
];

export default function KnightGraphicsCaseStudy() {
    const t = knightGraphicsTestimonial;

    return (
        <main className="min-h-screen bg-[#050505] text-[#e0e0e0] font-sans selection:bg-[#0066FF]/30 pt-[120px] pb-24 overflow-x-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-5%] right-[-10%] w-[50%] h-[50%] bg-red-500/10 blur-[150px] rounded-full"></div>
                <div className="absolute top-[30%] left-[-10%] w-[30%] h-[40%] bg-[var(--primary)]/10 blur-[120px] rounded-full"></div>
            </div>

            <Navbar />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">

                {/* HERO */}
                <div className="text-center mb-16 mt-8" data-animate="slide-up">
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8">
                        <AvailabilityBadge />
                        <span className="hidden sm:block text-zinc-700 text-xs">•</span>
                        <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] text-zinc-400 font-mono">
                            <span className="text-red-400 mr-1">&gt;_</span> CLIENT → WHITE-LABEL PARTNER
                        </span>
                    </div>
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] font-['Plus_Jakarta_Sans',sans-serif] mb-6">
                        <span className="text-white block mb-2">Knight Graphics:</span>
                        <span className="bg-gradient-to-r from-red-500 to-[var(--primary)] text-transparent bg-clip-text">From Client to Partner.</span>
                    </h1>
                    <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto font-['Inter',sans-serif] leading-relaxed">
                        We built the website for a Colombo creative studio. They liked the work enough to make us the development team behind their own client projects.
                    </p>
                </div>

                {/* SCREENSHOT */}
                <a
                    href={knightGraphics.url}
                    target="_blank"
                    rel="noopener"
                    className="group block mb-24 rounded-3xl overflow-hidden border border-white/10 bg-[#0A0A0A] shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
                    data-animate="fade"
                >
                    <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                        <span className="ml-3 text-[11px] text-zinc-500 font-mono">knightgraphics.io</span>
                        <ArrowUpRight className="w-3.5 h-3.5 ml-auto text-zinc-500 group-hover:text-white transition-colors" />
                    </div>
                    <Image
                        src={knightGraphics.screenshot}
                        alt="Knight Graphics website homepage, built by Mr² Labs"
                        width={1536}
                        height={695}
                        className="w-full h-auto group-hover:scale-[1.01] transition-transform duration-700"
                    />
                </a>

                {/* CHALLENGE VS SOLUTION */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mb-24">
                    <div className="bg-[#0A0A0A]/50 backdrop-blur-xl border border-white/5 rounded-3xl p-8 md:p-10 relative" data-animate="slide-right">
                        <h3 className="text-red-400 text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                            <AlertCircle className="w-3.5 h-3.5" /> The Problem
                        </h3>
                        <h2 className="text-2xl font-bold text-white mb-4">A great studio with a website that undersold it.</h2>
                        <p className="text-zinc-400 leading-relaxed font-['Inter',sans-serif] text-sm md:text-base">
                            Knight Graphics does strong brand, web, social and signage work, but they needed a site that showed it off, loaded fast, ranked on Google and turned visitors into project inquiries. They also had client projects needing serious engineering, like payments and booking systems, that sit outside a design studio&apos;s core skills.
                        </p>
                    </div>

                    <div className="bg-gradient-to-br from-[#0A0A0A] to-[#111] rounded-3xl p-8 md:p-10 relative border border-white/5" data-animate="slide-left" data-delay="1">
                        <h3 className="text-[var(--accent)] text-xs font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                            <Lightbulb className="w-3.5 h-3.5" /> What We Did
                        </h3>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-black flex items-center justify-center p-1 border border-white/10">
                                <Image src={knightGraphics.logo} alt="Knight Graphics logo" width={40} height={40} className="w-full h-full object-contain" />
                            </div>
                            <h2 className="text-2xl font-bold text-white">Knight Graphics</h2>
                        </div>
                        <p className="text-zinc-400 leading-relaxed font-['Inter',sans-serif] text-sm md:text-base">
                            We built their new website in Next.js in about two weeks. Then we became their white-label development team: when one of their clients needs an online store or a booking system, we build it and Knight Graphics delivers it under their name.
                        </p>
                    </div>
                </div>

                {/* METRICS */}
                <div className="w-full max-w-4xl mx-auto mb-24 relative" data-animate="fade">
                    <div className="relative bg-[#050505]/40 backdrop-blur-2xl border border-white/[0.05] rounded-[2rem] overflow-hidden">
                        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[0.05]">
                            {[
                                { value: '3', label: 'Projects Delivered', borderB: 'border-b border-white/[0.05] md:border-b-0' },
                                { value: '~2', suffix: 'wks', label: 'Website Kickoff to Launch', borderB: 'border-b border-white/[0.05] md:border-b-0' },
                                { value: '2', label: 'White-Label Platforms', borderB: '' },
                                { value: '1', label: 'Ongoing Partnership', borderB: '' },
                            ].map((m, i) => (
                                <div key={i} className={`p-8 text-center flex flex-col justify-center items-center ${m.borderB}`}>
                                    <div className="text-3xl md:text-4xl font-black font-['Plus_Jakarta_Sans',sans-serif] mb-2 tracking-tighter">
                                        <span className="bg-gradient-to-b from-white to-zinc-400 text-transparent bg-clip-text">{m.value}</span>
                                        {m.suffix && <span className="text-[var(--primary)] ml-1 text-xl md:text-2xl">{m.suffix}</span>}
                                    </div>
                                    <div className="text-zinc-500 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase">{m.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* SITE FEATURES */}
                <div className="mb-24">
                    <div className="text-center mb-14" data-animate="fade">
                        <h2 className="text-3xl md:text-4xl font-bold text-white font-['Plus_Jakarta_Sans',sans-serif]">Project 1: The Knight Graphics Website</h2>
                        <p className="text-zinc-500 mt-3 text-lg font-['Inter',sans-serif]">Next.js, GSAP, Three.js and Tailwind CSS. Live at <a href={knightGraphics.url} target="_blank" rel="noopener" className="text-white underline underline-offset-4 hover:text-[var(--primary)]">knightgraphics.io</a>. See how we approach <Link href="/web-development-sri-lanka" className="text-white underline underline-offset-4 hover:text-[var(--primary)]">web development in Sri Lanka</Link>.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {siteFeatures.map((f, i) => {
                            const Icon = f.icon;
                            return (
                                <div key={i} className="bg-[#0A0A0A]/80 backdrop-blur-md border border-white/5 hover:border-red-500/30 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1" data-animate="slide-up" data-delay={i % 3 + 1}>
                                    <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-5">
                                        <Icon className="w-5 h-5 text-red-400" />
                                    </div>
                                    <h3 className="text-white font-bold mb-3">{f.title}</h3>
                                    <p className="text-zinc-500 text-[13px] leading-relaxed font-['Inter',sans-serif]">{f.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* WHITE-LABEL PROJECTS */}
                <div id="white-label" className="mb-24 scroll-mt-32">
                    <div className="text-center mb-14" data-animate="fade">
                        <h2 className="text-3xl md:text-4xl font-bold text-white font-['Plus_Jakarta_Sans',sans-serif]">Projects 2 &amp; 3: Built White-Label</h2>
                        <p className="text-zinc-500 mt-3 text-lg font-['Inter',sans-serif] max-w-2xl mx-auto">
                            Knight Graphics handled the client, brand and design. We engineered the platform behind it.
                        </p>
                        <p className="inline-flex items-center gap-2 mt-5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-[11px] text-zinc-400">
                            <Lock className="w-3 h-3" /> End-client names and screenshots are kept private, as with all our white-label work.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {whiteLabelProjects.map((p) => (
                            <div key={p.id} className="bg-[#0A0A0A]/80 border border-white/5 rounded-3xl p-8 flex flex-col" data-animate="slide-up">
                                <span className="self-start px-3 py-1 mb-5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-widest uppercase text-zinc-300">{p.industry}</span>
                                <h3 className="text-2xl font-bold text-white mb-3">{p.title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-['Inter',sans-serif]">{p.summary}</p>
                                <ul className="space-y-2.5 mb-6 flex-1">
                                    {p.features.map((f) => (
                                        <li key={f} className="flex gap-2.5 text-[13px] text-zinc-300 font-['Inter',sans-serif]">
                                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> {f}
                                        </li>
                                    ))}
                                </ul>
                                <div className="flex flex-wrap gap-1.5">
                                    {p.stack.map((s) => (
                                        <span key={s} className="text-[10px] px-2 py-1 rounded border border-white/10 bg-white/[0.03] text-zinc-400 font-mono">{s}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* TESTIMONIAL */}
                <figure className="max-w-3xl mx-auto mb-24 bg-gradient-to-br from-[#0A0A0A] to-[#111] border border-white/10 rounded-3xl p-8 md:p-12 relative" data-animate="fade">
                    <Quote className="absolute top-8 right-8 w-10 h-10 text-white/5" />
                    <blockquote className="text-lg md:text-xl text-zinc-200 leading-relaxed font-['Inter',sans-serif] mb-8">
                        &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <figcaption className="flex items-center gap-4">
                        <Image src={t.photo} alt={t.name} width={56} height={56} className="w-14 h-14 rounded-full object-cover object-top border border-white/10" />
                        <div>
                            <div className="text-white font-bold">{t.name}</div>
                            <div className="text-zinc-500 text-sm">{t.role}</div>
                        </div>
                    </figcaption>
                </figure>

                {/* CTA */}
                <div className="max-w-4xl mx-auto rounded-3xl border border-[var(--primary)]/20 bg-gradient-to-b from-[#0A0A0A]/80 to-[#050505] p-8 md:p-12 text-center relative overflow-hidden" data-animate="fade">
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-bold text-white font-['Plus_Jakarta_Sans',sans-serif] mb-5">Run an agency? Get a dev team without hiring one.</h2>
                        <p className="text-zinc-400 text-base max-w-2xl mx-auto font-['Inter',sans-serif] leading-relaxed mb-10">
                            We build the websites, stores, booking systems and apps. You keep the client, the brand and the margin.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <Link href="/white-label" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[var(--primary)] text-white rounded-xl font-bold hover:brightness-110 transition-all">
                                <span>See How White-Label Works</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link href="/book" className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-white/10 text-white rounded-xl font-bold hover:bg-white/5 transition-all">
                                Book a Free Call
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <ScrollObserver />
        </main>
    );
}
