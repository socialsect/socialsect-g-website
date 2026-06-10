import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { blogPosts, blogCategories } from "@/lib/data/blog";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives on website development, SEO, digital marketing, mobile apps, and industry-specific digital growth from SocialSect.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        label="Insights"
        title="Perspectives on digital growth"
        description="Practical thinking on websites, applications, SEO, marketing, and the industries we serve. No fluff. No buzzwords."
      />

      <section className="bg-surface border-b border-gray">
        <div className="container-editorial section-padding">
          {/* Categories */}
          <div className="flex flex-wrap gap-3 mb-16">
            <span className="editorial-border bg-white px-4 py-2 text-body-sm font-medium text-primary border-primary">
              All
            </span>
            {blogCategories.map((cat) => (
              <span
                key={cat}
                className="editorial-border bg-white px-4 py-2 text-body-sm text-gray-dark"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block editorial-border bg-white p-8 transition-all duration-300 hover:border-primary h-full"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="label-caps">{post.category}</span>
                    <span className="text-gray">·</span>
                    <span className="text-body-sm text-gray-dark">{post.readTime}</span>
                  </div>
                  <h2 className="headline-display text-heading-lg mb-3 group-hover:text-primary transition-colors duration-200">
                    {post.title}
                  </h2>
                  <p className="prose-editorial text-body-sm mb-4">{post.excerpt}</p>
                  <time className="text-body-sm text-gray-dark" dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
