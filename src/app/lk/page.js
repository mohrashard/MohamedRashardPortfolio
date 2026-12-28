import Image from "next/image";
import Links from "./Links";
import styles from "./lk.module.css";

// Unlisted page for the TikTok bio. Do not link to it, add it to the sitemap, or block it
// in robots.js: a crawler has to be able to open the page to see the noindex below.
const url = "https://mr2labs.com/lk";
const title = "Win With AI | Mohamed Rashard";
const description = "Join the Win With AI WhatsApp community for Sri Lankans, tell me what you need built, chat with me, or read my case studies.";
const image = { url: "https://mr2labs.com/og/win-with-ai.jpg", width: 1200, height: 630, alt: "Win With AI logo" };

export const metadata = {
    title: { absolute: title },
    description,
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, siteName: "Win With AI", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
};

export const viewport = { themeColor: "#04103a" };

export default function WinWithAiPage() {
    return (
        <main className={styles.page}>
            <div className={styles.sky} aria-hidden="true">
                <i /><i /><i /><i /><i />
            </div>
            <div className={styles.column}>
                <Image src="/win-with-ai-blue.webp" alt="Win With AI logo" width={720} height={720} priority sizes="128px" className={styles.icon} />
                <h1>Win With AI</h1>
                <p className={styles.lead}>AI community for Sri&nbsp;Lankans, by&nbsp;Mohamed&nbsp;Rashard</p>
                <Links />
            </div>
        </main>
    );
}
