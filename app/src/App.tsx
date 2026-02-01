import { useMemo, useState } from "react";

// Single-file preview of the "Bloghub" jelly UI (blog grid, article page, studio shell).
// Tailwind is available in preview. No backend required.

type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "img"; url: string; alt: string; caption?: string }
  | { type: "quote"; text: string };

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  coverUrl: string;
  publishedAt: string;
  tags: string[];
  author: string;
  body: Block[];
};

const POSTS: Post[] = [
  {
    slug: "the-jelly-standard",
    title: "The Jelly Standard: writing that feels soft and sharp",
    excerpt:
      "A design-forward writing system: smooth UI, crisp typography, and SEO-ready structure.",
    coverUrl:
      "https://images.unsplash.com/photo-1520975958225-6f99f6b7b6a0?auto=format&fit=crop&w=1600&q=80",
    publishedAt: "2026-02-01T09:00:00.000Z",
    tags: ["design", "writing", "seo"],
    author: "Admin",
    body: [
      { type: "p", text: "This is a preview-only post. Your backend will replace this." },
      { type: "h2", text: "What this template gives you" },
      {
        type: "p",
        text: "A blog grid, an article renderer with inline images, and a studio shell—all with a soft jelly theme.",
      },
      {
        type: "img",
        url: "https://images.unsplash.com/photo-1526481280695-3c687fd5432c?auto=format&fit=crop&w=1600&q=80",
        alt: "Soft light over a desk",
        caption: "Inline images with captions are supported in the renderer.",
      },
      { type: "quote", text: "Great publishing UX disappears. Great writing remains." },
      { type: "p", text: "Next step: wire these screens to your API and database." },
    ],
  },
  {
    slug: "grid-first-blog",
    title: "Grid-first blog layouts that look premium",
    excerpt:
      "How to make a blog feel like a product: card hierarchy, spacing, and gentle motion.",
    coverUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    publishedAt: "2026-01-25T12:30:00.000Z",
    tags: ["ui", "layout"],
    author: "Admin",
    body: [
      { type: "p", text: "Cards, spacing, and intentional motion do the heavy lifting." },
      { type: "h2", text: "The recipe" },
      { type: "p", text: "Big cover. Short excerpt. Gentle hover. Clear typography." },
    ],
  },
];

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "2-digit" });
}

function cn(...parts: Array<string | false | undefined | null>) {
  return parts.filter(Boolean).join(" ");
}

function BlobBackground() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-white" />
    </div>
  );
}

function JellyCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-gray-200",
        "bg-white",
        "shadow-lg shadow-gray-200/50",
        className
      )}
    >
      {children}
    </div>
  );
}

function SoftButton({
  variant = "primary",
  color = "violet",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
  color?: "violet" | "pink" | "blue" | "green" | "orange";
}) {
  const base =
    "inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2";

  const colorStyles = {
    violet: variant === "primary"
      ? "bg-violet-500 text-white hover:bg-violet-600 focus:ring-violet-500 shadow-lg shadow-violet-500/30"
      : "bg-violet-50 text-violet-700 hover:bg-violet-100 focus:ring-violet-500",
    pink: variant === "primary"
      ? "bg-pink-500 text-white hover:bg-pink-600 focus:ring-pink-500 shadow-lg shadow-pink-500/30"
      : "bg-pink-50 text-pink-700 hover:bg-pink-100 focus:ring-pink-500",
    blue: variant === "primary"
      ? "bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500 shadow-lg shadow-blue-500/30"
      : "bg-blue-50 text-blue-700 hover:bg-blue-100 focus:ring-blue-500",
    green: variant === "primary"
      ? "bg-emerald-500 text-white hover:bg-emerald-600 focus:ring-emerald-500 shadow-lg shadow-emerald-500/30"
      : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 focus:ring-emerald-500",
    orange: variant === "primary"
      ? "bg-orange-500 text-white hover:bg-orange-600 focus:ring-orange-500 shadow-lg shadow-orange-500/30"
      : "bg-orange-50 text-orange-700 hover:bg-orange-100 focus:ring-orange-500",
  };

  return (
    <button
      {...props}
      className={cn(
        base,
        colorStyles[color],
        "active:scale-[0.98] hover:scale-[1.02]",
        "[transition:transform_150ms_ease,background_150ms,box-shadow_150ms]",
        className
      )}
    />
  );
}

function TopNav({
  route,
  setRoute,
}: {
  route: string;
  setRoute: (r: string) => void;
}) {
  return (
    <header className="mx-auto w-full max-w-6xl px-4 pt-6">
      <div className="flex items-center justify-between">
        <button onClick={() => setRoute("blog")}
          className="flex items-center gap-3 text-left"
        >
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 shadow-lg shadow-violet-500/30">
            <span className="text-lg text-white">&#10022;</span>
          </div>
          <div className="leading-tight">
            <div className="text-base font-bold tracking-tight text-gray-900">Bloghub</div>
            <div className="text-xs text-gray-500">Creative publishing</div>
          </div>
        </button>

        <nav className="flex items-center gap-2">
          <SoftButton
            variant={route.startsWith("blog") ? "primary" : "ghost"}
            color="blue"
            onClick={() => setRoute("blog")}
          >
            Blog
          </SoftButton>
          <SoftButton
            variant={route.startsWith("studio") ? "primary" : "ghost"}
            color="pink"
            onClick={() => setRoute("studio")}
          >
            Studio
          </SoftButton>
        </nav>
      </div>
    </header>
  );
}

function PostCard({ post, onOpen }: { post: Post; onOpen: () => void }) {
  const date = new Date(post.publishedAt).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });

  return (
    <button onClick={onOpen} className="block text-left">
      <JellyCard className="overflow-hidden">
        <div className="relative aspect-[16/9]">
          <img src={post.coverUrl} alt={post.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.35),transparent_55%)]" />
        </div>
        <div className="p-5">
          <div className="mb-2 flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((t, i) => (
              <span
                key={t}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-medium",
                  i === 0 && "bg-blue-100 text-blue-700",
                  i === 1 && "bg-pink-100 text-pink-700",
                  i === 2 && "bg-emerald-100 text-emerald-700"
                )}
              >
                {t}
              </span>
            ))}
          </div>
          <h3 className="text-[15px] font-semibold tracking-tight text-gray-900">
            {post.title}
          </h3>
          <p className="mt-2 text-sm text-gray-600">{post.excerpt}</p>
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
            <span>{post.author}</span>
            <span>{date}</span>
          </div>
        </div>
      </JellyCard>
    </button>
  );
}

function Prose({ post }: { post: Post }) {
  return (
    <div className="prose max-w-none">
      {post.body.map((block, idx) => {
        if (block.type === "h2")
          return (
            <h2 key={idx} className="mt-10 text-xl font-bold text-gray-900">
              {block.text}
            </h2>
          );
        if (block.type === "quote")
          return (
            <div key={idx} className="mt-6 p-5 bg-gradient-to-r from-violet-50 to-pink-50 rounded-xl border-l-4 border-violet-500">
              <p className="text-sm text-gray-700 italic">"{block.text}"</p>
            </div>
          );
        if (block.type === "img")
          return (
            <figure key={idx} className="mt-6">
              <div className="overflow-hidden rounded-xl shadow-lg">
                <img src={block.url} alt={block.alt} className="h-auto w-full object-cover" />
              </div>
              {block.caption && <figcaption className="mt-2 text-xs text-gray-500 text-center">{block.caption}</figcaption>}
            </figure>
          );
        return (
          <p key={idx} className="mt-4 text-sm text-gray-600 leading-relaxed">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}

function BlogIndex({ onOpenPost }: { onOpenPost: (slug: string) => void }) {
  return (
    <div className="space-y-6">
      <JellyCard className="p-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Blog</h1>
            <p className="mt-1 text-sm text-gray-500">Creative writing, beautiful design.</p>
          </div>
          <div className="mt-4 flex w-full items-center gap-2 md:mt-0 md:w-auto">
            <input
              placeholder="Search posts..."
              className="w-full md:w-64 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-gray-400"
            />
          </div>
        </div>
      </JellyCard>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {POSTS.map((p) => (
          <PostCard key={p.slug} post={p} onOpen={() => onOpenPost(p.slug)} />
        ))}
      </div>
    </div>
  );
}

function BlogPost({ post, onBack }: { post: Post; onBack: () => void }) {
  return (
    <article className="space-y-6">
      <JellyCard className="overflow-hidden">
        <div className="relative aspect-[21/9]">
          <img src={post.coverUrl} alt={post.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.55),transparent_60%)]" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-xs">
                  {t}
                </span>
              ))}
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight">{post.title}</h1>
            <p className="mt-2 text-sm text-white/80">{post.excerpt}</p>
            <div className="mt-3 text-xs text-white/70">
              {post.author} · {formatDate(post.publishedAt)}
            </div>
          </div>
        </div>
      </JellyCard>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          <SoftButton color="blue" onClick={() => window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent("https://example.com/blog/" + post.slug), "_blank", "noopener,noreferrer")}>Share on LinkedIn</SoftButton>
          <SoftButton variant="ghost" color="green" onClick={() => navigator.clipboard.writeText("https://example.com/blog/" + post.slug)}>
            Copy link
          </SoftButton>
        </div>
        <SoftButton variant="ghost" color="violet" onClick={onBack}>Back to grid</SoftButton>
      </div>

      <JellyCard className="p-6">
        <Prose post={post} />
      </JellyCard>
    </article>
  );
}

function StudioShell({ section, setSection }: { section: string; setSection: (s: string) => void }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
      <JellyCard className="p-4">
        <div className="mb-3 text-sm font-bold tracking-tight text-gray-900">Studio</div>
        <nav className="space-y-2 text-sm">
          {[
            { key: "dashboard", label: "Dashboard" },
            { key: "posts", label: "Posts" },
            { key: "assets", label: "Assets" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setSection(item.key)}
              className={cn(
                "block w-full text-left rounded-xl px-3 py-2.5 font-medium transition",
                section === item.key
                  ? "bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-6 rounded-xl bg-blue-50 p-3 text-xs text-blue-700">
          UI preview mode. Connect your API to go live.
        </div>
      </JellyCard>

      <div className="space-y-4">
        {section === "dashboard" && (
          <>
            <JellyCard className="p-6">
              <h1 className="text-2xl font-bold tracking-tight text-gray-900">Studio</h1>
              <p className="mt-1 text-sm text-gray-500">Manage your content, assets, and publications.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <SoftButton color="green">Create new post</SoftButton>
                <SoftButton variant="ghost" color="orange">Upload asset</SoftButton>
              </div>
            </JellyCard>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { label: "Drafts", value: 3, color: "bg-orange-500" },
                { label: "Scheduled", value: 1, color: "bg-blue-500" },
                { label: "Published", value: 12, color: "bg-emerald-500" }
              ].map((c) => (
                  <JellyCard key={c.label} className="p-5 overflow-hidden relative">
                    <div className={`absolute top-0 left-0 w-1 h-full ${c.color}`} />
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">{c.label}</div>
                    <div className="mt-2 text-3xl font-bold tracking-tight text-gray-900">{c.value}</div>
                  </JellyCard>
                )
              )}
            </div>
          </>
        )}

        {section === "posts" && (
          <>
            <JellyCard className="p-6">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-gray-900">Posts</h2>
                  <p className="text-sm text-gray-500">List, filter, and publish.</p>
                </div>
                <SoftButton color="green">Create new</SoftButton>
              </div>
            </JellyCard>
            <JellyCard className="p-4">
              <div className="space-y-2">
                {[
                  { status: "Draft", title: "The Jelly Standard", color: "bg-orange-500" },
                  { status: "Scheduled", title: "Grid-first blog layouts", color: "bg-blue-500" },
                  { status: "Published", title: "Hello world", color: "bg-emerald-500" }
                ].map((row) => (
                    <div
                      key={row.title}
                      className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 text-sm hover:bg-gray-100 transition cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-2 h-2 rounded-full ${row.color}`} />
                        <span className="text-gray-500 text-xs font-medium w-20">{row.status}</span>
                        <span className="font-medium text-gray-900">{row.title}</span>
                      </div>
                      <button className="text-xs font-medium text-blue-600 hover:text-blue-700">Edit</button>
                    </div>
                  )
                )}
              </div>
            </JellyCard>
          </>
        )}

        {section === "assets" && (
          <>
            <JellyCard className="p-6">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-gray-900">Assets</h2>
                  <p className="text-sm text-gray-500">Upload and reuse images.</p>
                </div>
                <SoftButton color="orange">Upload</SoftButton>
              </div>
            </JellyCard>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <JellyCard key={i} className="overflow-hidden group cursor-pointer hover:shadow-xl transition">
                  <div className="aspect-[16/10] bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="p-4">
                    <div className="text-sm font-medium text-gray-900">Image_{i + 1}.jpg</div>
                    <div className="mt-1 text-xs text-gray-500">Click to add alt text</div>
                  </div>
                </JellyCard>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<string>("blog");
  const [studioSection, setStudioSection] = useState<string>("dashboard");

  const currentPost = useMemo(() => {
    if (!route.startsWith("blog/")) return null;
    const slug = route.split("/")[1];
    return POSTS.find((p) => p.slug === slug) ?? null;
  }, [route]);

  return (
    <div className="min-h-screen">
      <BlobBackground />
      <div className="relative">
        <TopNav route={route} setRoute={setRoute} />
        <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6">
          {route === "blog" && <BlogIndex onOpenPost={(slug) => setRoute(`blog/${slug}`)} />}
          {route.startsWith("blog/") && currentPost && (
            <BlogPost post={currentPost} onBack={() => setRoute("blog")} />
          )}
          {route.startsWith("studio") && (
            <StudioShell section={studioSection} setSection={setStudioSection} />
          )}
        </main>
      </div>
    </div>
  );
}
