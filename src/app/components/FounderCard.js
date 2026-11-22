import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";

const fontHeadline = { fontFamily: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif" };
const fontBody = { fontFamily: "var(--font-inter), 'Inter', sans-serif" };
const fontLabel = { fontFamily: "var(--font-geist-mono), 'Geist Mono', monospace" };

/**
 * Founder intro with photo. People hire people: this puts a face and a name
 * next to every call to action.
 */
export default function FounderCard({ heading = "You'll work directly with me." }) {
    return (
        <section className="bg-[#050505] py-16 sm:py-20">
            <div className="max-w-5xl mx-auto px-5 sm:px-8">
                <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 md:gap-12 items-center rounded-3xl border border-white/[0.07] bg-gradient-to-br from-white/[0.03] to-transparent p-6 sm:p-10">
                    <div className="relative mx-auto w-[220px] md:w-full aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-b from-[var(--primary)]/25 to-[#0A0A0A] border border-white/10">
                        <Image
                            src="/team/mohamed-rashard.png"
                            alt="Mohamed Rashard, founder of Mr² Labs"
                            fill
                            sizes="(max-width: 768px) 220px, 280px"
                            className="object-cover object-top"
                        />
                    </div>
                    <div>
                        <p className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[var(--accent)] mb-4" style={fontLabel}>Meet the Founder</p>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-50 tracking-tight mb-5" style={fontHeadline}>{heading}</h2>
                        <p className="text-zinc-400 text-base leading-relaxed mb-4" style={fontBody}>
                            I&rsquo;m Mohamed Rashard, founder and lead engineer at Mr² Labs. No account managers and no hand-offs to juniors: you talk to me, and I build your product.
                        </p>
                        <p className="text-zinc-400 text-base leading-relaxed mb-6" style={fontBody}>
                            I build web apps, MVPs and AI tools with Next.js, React Native and Supabase, for founders and for agencies who need a reliable dev partner.
                        </p>
                        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-8 text-sm text-zinc-300" style={fontBody}>
                            <span className="inline-flex items-center gap-2"><GraduationCap size={16} className="text-[var(--primary)]" /> B.Sc. Software Engineering, First Class Honours</span>
                            <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-[var(--primary)]" /> Colombo, Sri Lanka (UTC+5:30)</span>
                        </div>
                        <Link
                            href="/book"
                            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[var(--primary)] hover:bg-[#0055d4] text-white text-[11px] font-bold tracking-[0.15em] uppercase transition-colors"
                            style={fontLabel}
                        >
                            Book a Free Call <ArrowUpRight size={14} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
