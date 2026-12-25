import { getSortedPostsData } from '../lib/posts';
import { assets } from './digital-assets/data';
import pseoData from '../data/pseo-slugs.json';
import { SITE_URL } from '../lib/site';

export default async function sitemap() {
  const baseUrl = SITE_URL;

  // 1. Static Routes
  const staticRoutes = [
    "",
    "/services",
    "/case-studies",
    "/case-studies/ignite-ed",
    "/case-studies/grabme",
    "/case-studies/knight-graphics",
    "/pricing",
    "/white-label",
    "/web-development-sri-lanka",
    "/72-hour-mvp",
    "/fix-vibe-coded-app",
    "/testimonials",
    "/labs",
    "/blog",
    "/privacy",
    "/cost-to-build",
    "/digital-assets"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/blog" || route === "/labs" ? "weekly" : "monthly",
    priority: route === "" ? 1 : (route === "/services" || route === "/case-studies" || route === "/pricing" || route === "/white-label") ? 0.9 : route === "/privacy" ? 0.3 : 0.8,
  }));

  // 2. Dynamic Blog Posts
  const posts = getSortedPostsData().map((post) => ({
    url: `${baseUrl}/blog/${post.id}`,
    lastModified: new Date(post.date),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  // 3. Dynamic Digital Assets
  const digitalAssets = assets.map((asset) => ({
    url: `${baseUrl}/digital-assets/${asset.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // 4. Dynamic Cost-to-Build pages
  // Location pages are noindexed (see cost-to-build/[slug]/page.tsx), so keep them out of the sitemap.
  const costToBuildPages = pseoData.filter((project) => !project.location).map((project) => ({
    url: `${baseUrl}/cost-to-build/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...posts, ...digitalAssets, ...costToBuildPages];
}
