import { ogSize, renderOgImage } from "@/lib/og";
import { getPost, posts } from "@/lib/posts";

// The share image of each post: its title on the site's green card.
export const size = ogSize;
export const contentType = "image/png";
export const alt = "FindTaxCalculator blog article";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  return renderOgImage(post?.title ?? "FindTaxCalculator blog", post ? `Blog · ${post.tag}` : "");
}
