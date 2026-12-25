const base = "https://aisan-tafeem.vercel.app";
const paths = ["/", "/projects", "/expertise", "/about",
  "/projects/creator-retention-coach", "/projects/ai-operations-agent", "/projects/campaigncrew-ai", "/projects/ai-video-factory", "/projects/replyguard-ai", "/projects/tafs-pilot", "/projects/verified-shopping-assistant", "/projects/emotion-detection-system"];
export default function sitemap() { return paths.map(path => ({ url: base + path })); }
