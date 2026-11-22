// Partner + testimonial data shared by the Knight Graphics case study,
// the testimonials page, the homepage testimonials and the /white-label page.
//
// IMPORTANT: white-label end clients must never be named or shown in screenshots.
// Describe them by industry only.

export const knightGraphics = {
    name: "Knight Graphics",
    url: "https://www.knightgraphics.io",
    logo: "/case-studies/knight-graphics-logo.png",
    screenshot: "/case-studies/knight-graphics-home.jpg",
    location: "Colombo, Sri Lanka",
    description: "Founder-led creative studio for brand identity, websites, social media and signage.",
};

// DRAFT WORDING: Ismail has given permission to be featured, but confirm he is
// happy with these exact words (or swap in his own) before deploying.
export const knightGraphicsTestimonial = {
    quote:
        "Mr² Labs built our studio website, then became the development team behind our client projects, including an e-commerce store with online payments and a full tour booking platform. They move fast, talk to us directly, and deliver work we are proud to put our name on.",
    name: "Ismail Yousuf",
    role: "Founder, Knight Graphics",
    photo: "/team/ismail-yousuf-knight-graphics.jpg",
    company: "Knight Graphics",
    companyUrl: "https://www.knightgraphics.io",
};

export const whiteLabelProjects = [
    {
        id: "halal-grocery",
        industry: "E-commerce",
        title: "Halal Grocery Online Store",
        summary:
            "A full online grocery store for an overseas halal retailer, built for a Knight Graphics client and delivered under their brand.",
        features: [
            "Product catalogue with categories, search and product pages",
            "Cart and card checkout through Stripe, with payment webhooks",
            "Admin dashboard for products, orders and customers",
            "Coupons and promotional banners managed by the owner",
            "Wholesale inquiry flow for bulk buyers",
            "SEO setup with an auto-generated sitemap",
        ],
        stack: ["Next.js", "Supabase", "Stripe"],
    },
    {
        id: "tour-booking",
        industry: "Travel & Tourism",
        title: "Tour Booking Platform",
        summary:
            "A booking website and admin system for a Sri Lankan private tour operator serving international travellers, built for a Knight Graphics client.",
        features: [
            "Tours, destinations, experiences and vehicle fleet pages",
            "Step-by-step booking flow for travellers",
            "Online payments through PayHere",
            "Live currency conversion for overseas visitors",
            "8-module admin panel: tours, destinations, activities, vehicles, banners, bookings, enquiries, settings",
            "Policy pages for cancellations, refunds and terms",
        ],
        stack: ["Next.js", "Supabase", "PayHere"],
    },
];
