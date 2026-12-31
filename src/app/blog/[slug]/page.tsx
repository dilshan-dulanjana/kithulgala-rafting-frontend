import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { Shell } from "@/components/Shell";
import { getPost } from "@/lib/content";
import { day } from "@/lib/format";

type Props = PageProps<"/blog/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Story not found" };
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.summary, images: post.cover_image ? [post.cover_image] : undefined },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-5 py-12">
        <h1>{post.title}</h1>
        <p className="mt-5 text-moss">
          {post.author}
          {post.published_at && `, ${day(post.published_at)}`}
        </p>
        {post.cover_image && (
          <div className="relative mt-8 aspect-[3/2]">
            <Photo src={post.cover_image} alt="" sizes="(min-width: 768px) 48rem, 100vw" />
          </div>
        )}
        {/* Sanitised by the API (nh3) when it is saved. */}
        <div className="rich mt-10 text-lg" dangerouslySetInnerHTML={{ __html: post.content_html }} />
        <Link href="/book" className="btn btn-main mt-12">
          Book a trip
        </Link>
      </article>
    </Shell>
  );
}
