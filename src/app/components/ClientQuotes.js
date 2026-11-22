import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { knightGraphicsTestimonial } from "@/lib/partners";

const fontHeadline = { fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif" };
const fontBody = { fontFamily: "var(--font-inter), 'Inter', sans-serif" };
const fontLabel = { fontFamily: "var(--font-geist-mono), 'Geist Mono', monospace" };

const quotes = [
    { ...knightGraphicsTestimonial, href: "/case-studies/knight-graphics" },
    {
        quote: "Mr² Labs delivered entire admin panel in 48 hours. The speed, clarity, and quality were beyond what we expected.",
        name: "Ahmed H. Ifthikar",
        role: "Founder of Batpeida & Co-founder of Ignite Ed",
        photo: "/ahmed.jpg",
        href: "/case-studies/ignite-ed",
    },
];

export default function ClientQuotes() {
    return (
        <section className="bg-[#050505] border-t border-white/[0.04] py-20 sm:py-24">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <div className="text-center mb-12">
                    <p className="text-[10px] tracking-[0.25em] uppercase font-semibold text-zinc-400 mb-4" style={fontLabel}>What Clients Say</p>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-50 tracking-tight" style={fontHeadline}>
                        Don&rsquo;t take our word for it.
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {quotes.map((q) => (
                        <figure key={q.name} className="flex flex-col rounded-3xl border border-white/[0.07] bg-white/[0.02] p-7 sm:p-9">
                            <blockquote className="text-zinc-200 text-base sm:text-lg leading-relaxed flex-1 mb-8" style={fontBody}>
                                &ldquo;{q.quote}&rdquo;
                            </blockquote>
                            <figcaption className="flex items-center gap-4">
                                <Image src={q.photo} alt={q.name} width={52} height={52} className="w-13 h-13 rounded-full object-cover object-top border border-white/10" style={{ width: 52, height: 52 }} />
                                <div className="flex-1 min-w-0">
                                    <div className="text-white font-bold text-sm" style={fontHeadline}>{q.name}</div>
                                    <div className="text-zinc-500 text-xs" style={fontBody}>{q.role}</div>
                                </div>
                                <Link href={q.href} className="shrink-0 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--primary)] hover:text-[var(--accent)]" style={fontLabel}>
                                    Case study <ArrowRight size={12} />
                                </Link>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
