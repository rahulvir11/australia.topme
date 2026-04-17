// components/BlogSection.jsx
"use client";

import { useRouter } from "next/navigation";

const blogPosts = [
  {
    id: "choose-company",
    title: "How to Choose a Website Development Company in India",
    excerpt: "Key factors: portfolio, SEO integration, pricing, support. Choose the best website development company in India.",
  },
  {
    id: "local-seo",
    title: "Why Local SEO Matters for Indian Businesses",
    excerpt: "Local SEO helps Indian businesses rank on Google Maps and attract nearby customers. Learn strategies.",
  },
  {
    id: "custom-vs-template",
    title: "Custom Website vs Template: What's Best for Indian Market?",
    excerpt: "Compare custom development vs templates: SEO, scalability, cost. Find the right choice.",
  },
];

export default function BlogSection({ onConnectClick }) {
  const router = useRouter();

  return (
    <div className="my-12">
      <h2 className="section-title">Latest from Our Blog</h2>
      <p className="text-[#bfd9cc] max-w-2xl mx-auto text-center text-sm mb-6 px-3">
        Practical insights for Indian businesses
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {blogPosts.map((post) => (
          <div key={post.id} className="glass-card p-5 hover:-translate-y-1 transition">
            <h3 className="text-lg font-bold mb-2">{post.title}</h3>
            <p className="text-[#d0e0d4] text-sm mb-3">{post.excerpt.substring(0, 80)}...</p>
            <button
              onClick={() => router.push(`/blog/${post.id}`)}
              className="btn-outline text-xs"
            >
              Read More →
            </button>
          </div>
        ))}
      </div>
      <div className="text-center mt-6">
        <button
          onClick={() => router.push("/blog")}
          className="btn-outline"
        >
          View All Blogs →
        </button>
      </div>
    </div>
  );
}