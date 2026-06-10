import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CTABlock } from "@/components/sections/CTABlock";
import { Reveal } from "@/components/motion/Reveal";
import { blogPosts, getBlogPostBySlug } from "@/lib/data/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <article className="bg-white border-b border-gray">
        <div className="container-editorial section-padding">
          <div className="max-w-prose mx-auto">
            <Reveal>
              <div className="flex items-center gap-3 mb-8">
                <span className="label-caps">{post.category}</span>
                <span className="text-gray">·</span>
                <span className="text-body-sm text-gray-dark">{post.readTime} read</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="headline-display text-display-sm md:text-display-md mb-6">
                {post.title}
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <time className="text-body-sm text-gray-dark block mb-12" dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </Reveal>
            <div className="space-y-6">
              {post.content.map((paragraph, i) => (
                <Reveal key={i} delay={0.2 + i * 0.05}>
                  <p className="prose-editorial text-body-lg">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </article>

      <section className="bg-surface border-b border-gray">
        <div className="container-editorial py-16">
          <p className="label-caps mb-6">More Insights</p>
          <div className="flex flex-wrap gap-4">
            {blogPosts
              .filter((p) => p.slug !== post.slug)
              .slice(0, 3)
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="editorial-border bg-white px-6 py-3 text-body-sm font-medium hover:border-primary hover:text-primary transition-all duration-200"
                >
                  {p.title}
                </Link>
              ))}
          </div>
        </div>
      </section>

      <CTABlock
        title="Want to apply this thinking to your business?"
        description="Schedule a consultation. We will review your digital presence and identify practical next steps."
      />
    </>
  );
}
