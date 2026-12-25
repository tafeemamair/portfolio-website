import { notFound } from "next/navigation";
import { ProjectDetailPage } from "../../portfolio-content";

const titles = {
  "creator-retention-coach": "Creator Retention Coach",
  "ai-operations-agent": "AI Operations Agent",
  "campaigncrew-ai": "CampaignCrew AI",
  "ai-video-factory": "AI Video Factory",
  "replyguard-ai": "ReplyGuard AI",
  "tafs-pilot": "Taf’s Pilot",
  "verified-shopping-assistant": "Verified Shopping Assistant",
  "emotion-detection-system": "Emotion Detection System"
};

export function generateStaticParams() {
  return Object.keys(titles).map(slug => ({ slug }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (!Object.hasOwn(titles, slug)) return {};
  return { title: titles[slug] + " | Aisan Tafeem Amair", description: "Project case study: " + titles[slug] + ". Approach, technology and outcome.", alternates: { canonical: "/projects/" + slug } };
}
export default async function Page({ params }) {
  const { slug } = await params;
  if (!Object.hasOwn(titles, slug)) notFound();
  return <ProjectDetailPage slug={slug} />;
}
