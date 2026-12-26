"use client";

import { useRef, useState } from "react";
import { BookOpen, CalendarDays, Check, ChevronRight, Copy, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import styles from "./lk.module.css";

const COMMUNITY = "https://chat.whatsapp.com/JcZ5lsB4zjbAZf3oHQUGpt";
const CHAT = "https://wa.me/94719382296";

const links = [
    { href: COMMUNITY, title: "Join the community", note: "WhatsApp community", icon: FaWhatsapp, tile: styles.green, whatsapp: true },
    { href: "/book/direct", title: "Book a call", note: "Free, 15 minutes", icon: CalendarDays, tile: styles.blue },
    { href: CHAT, title: "Chat with me", note: "071 938 2296", icon: FaWhatsapp, tile: styles.green, whatsapp: true },
    { href: "/case-studies", title: "Read my case studies", note: "Projects I have built", icon: BookOpen, tile: styles.blue },
];

// Apps such as TikTok open links in their own browser. On Android that browser often cannot
// hand over to WhatsApp and shows an error page, so those visitors get instructions instead.
const isAndroidInAppBrowser = () => {
    const ua = navigator.userAgent;
    return /Android/i.test(ua) && /; wv\)|tiktok|musical_ly|bytedance|bytelocale|trill|FBAN|FBAV|Instagram/i.test(ua);
};

// In-app browsers often refuse the clipboard API, so fall back to copying the visible link.
async function copyLink(element) {
    try {
        await navigator.clipboard.writeText(element.textContent);
        return true;
    } catch {
        window.getSelection().selectAllChildren(element);
        return document.execCommand("copy");
    }
}

export default function Links() {
    const dialog = useRef(null);
    const link = useRef(null);
    const [target, setTarget] = useState(COMMUNITY);
    const [copyState, setCopyState] = useState("idle");

    const showHelp = (url) => {
        setTarget(url);
        setCopyState("idle");
        dialog.current?.showModal();
    };

    const openWhatsApp = (event) => {
        if (!isAndroidInAppBrowser()) return;
        event.preventDefault();
        showHelp(event.currentTarget.href);
    };

    return (
        <>
            <nav aria-label="Links" className={styles.list}>
                {links.map(({ href, title, note, icon: Icon, tile, whatsapp }) => (
                    <a key={href} href={href} onClick={whatsapp ? openWhatsApp : undefined} className={styles.row}>
                        <span className={`${styles.tile} ${tile}`}><Icon size={24} aria-hidden="true" /></span>
                        <span className={styles.text}>
                            <strong>{title}</strong>
                            <small>{note}</small>
                        </span>
                        <ChevronRight size={20} aria-hidden="true" className={styles.chevron} />
                    </a>
                ))}
            </nav>
            <button type="button" onClick={() => showHelp(COMMUNITY)} className={styles.help}>
                WhatsApp not opening?
            </button>

            <dialog ref={dialog} aria-labelledby="open-help" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} className={styles.dialog}>
                <div className={styles.sheet}>
                    <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={styles.closeButton}>
                        <X size={20} aria-hidden="true" />
                    </button>
                    <h2 id="open-help">One more step</h2>
                    <p>Apps like TikTok can block WhatsApp links. Open the link in your phone&rsquo;s browser instead.</p>
                    <ol>
                        <li>Copy the link below.</li>
                        <li>Open Chrome or your usual browser.</li>
                        <li>Paste it and go. WhatsApp will open.</li>
                    </ol>
                    <button type="button" onClick={async () => setCopyState((await copyLink(link.current)) ? "copied" : "failed")} className={styles.button}>
                        {copyState === "copied" ? <Check size={20} aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
                        {copyState === "copied" ? "Link copied" : "Copy WhatsApp link"}
                    </button>
                    <p role="status" className={styles.status}>
                        {copyState === "failed" && "Could not copy. Press and hold the link to copy it."}
                    </p>
                    <p ref={link} className={styles.link}>{target}</p>
                    <p className={styles.tip}>Or open this app&rsquo;s menu at the top, choose &ldquo;Open in browser&rdquo;, and tap the button again.</p>
                </div>
            </dialog>
        </>
    );
}
