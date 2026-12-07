import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { articleImage, getArticle, getRelatedArticles } from "@/lib/articles";
import { SiteNav } from "@/components/SiteNav";

const legacyArticleRedirects: Record<string, string> = {
  "abc-songs-for-kids-with-autism": "abc-songs-for-preschool-kids",
  "how-music-helps-autistic-children-learn": "how-music-helps-kids-learn",
  "inclusive-kids-learning-videos": "screen-time-learning-activities-for-kids",
  "visual-learning-activities-for-autistic-children": "screen-time-learning-activities-for-kids",
};

/** Article dates are stored as "2026-06-08" or "May 26, 2026"; schema.org needs YYYY-MM-DD. */
function toIsoDate(value: string | undefined) {
  if (!value) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export const Route = createFileRoute("/articles/$slug")({
  component: ArticlePage,
  loader: ({ params }) => {
    const redirectSlug = legacyArticleRedirects[params.slug];
    if (redirectSlug) {
      throw redirect({
        to: "/articles/$slug",
        params: { slug: redirectSlug },
        statusCode: 301,
      });
    }

    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData.title} | Amare's Big Planet` },
      { name: "description", content: loaderData.description },
      { name: "keywords", content: loaderData.keywords.join(", ") },
      { property: "og:title", content: `${loaderData.title} | Amare's Big Planet` },
      { property: "og:description", content: loaderData.description },
      { property: "og:url", content: `https://amaresbigplanet.com/articles/${loaderData.slug}` },
      { property: "og:image", content: articleImage(loaderData.videoId) },
      { name: "twitter:image", content: articleImage(loaderData.videoId) },
      { property: "og:type", content: "article" },
    ],
    links: [
      { rel: "canonical", href: `https://amaresbigplanet.com/articles/${loaderData.slug}` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: loaderData.title,
          description: loaderData.description,
          keywords: loaderData.keywords,
          image: articleImage(loaderData.videoId),
          author: {
            "@type": "Organization",
            name: "Amare's Big Planet",
          },
          publisher: {
            "@type": "Organization",
            name: "Amare's Big Planet",
          },
          ...(toIsoDate(loaderData?.publishDate) ? { datePublished: toIsoDate(loaderData?.publishDate) } : {}),
          mainEntityOfPage: `https://amaresbigplanet.com/articles/${loaderData.slug}`,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://amaresbigplanet.com/" },
            { "@type": "ListItem", position: 2, name: "Learning Hub", item: "https://amaresbigplanet.com/articles" },
            {
              "@type": "ListItem",
              position: 3,
              name: loaderData.title,
              item: `https://amaresbigplanet.com/articles/${loaderData.slug}`,
            },
          ],
        }),
      },
    ],
  }),
});

function ArticlePage() {
  const article = Route.useLoaderData();
  const related = getRelatedArticles(article.slug, 3);
  const inlineRelated = related.slice(0, 2);

  return (
    <main className="min-h-screen bg-[#fffdf7] text-[#10172a]">
      <SiteNav active="Articles" />

      <article className="mx-auto max-w-4xl px-4 py-12">
        <Link to="/articles" className="font-bold text-[#0f7c90]">Back to Learning Hub</Link>
        <p className="mt-6 text-sm font-bold text-[#5b6f82]">Amare's Big Planet guide</p>
        <p className="mt-8 text-sm font-extrabold uppercase tracking-[0.2em] text-[#0f7c90]">{article.category}</p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-6xl">{article.title}</h1>
        <p className="mt-5 text-lg leading-8 text-[#4b5f75]">{article.description}</p>

        {article.videoId && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#d8eef7] bg-black shadow-lg">
            <iframe
              src={`https://www.youtube.com/embed/${article.videoId}`}
              title={article.videoTitle}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="aspect-video w-full border-0"
            />
          </div>
        )}

        {article.intro && (
          <p className="mt-8 text-lg leading-8 text-[#26394d]">{article.intro}</p>
        )}

        {inlineRelated.length > 0 && (
          <nav aria-label="Related article links" className="mt-8 rounded-2xl border border-[#d8eef7] bg-white p-5 shadow-sm">
            <h2 className="text-xl font-extrabold">Keep exploring this topic</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {inlineRelated.map((item) => (
                <Link
                  key={item.slug}
                  to="/articles/$slug"
                  params={{ slug: item.slug }}
                  className="rounded-full bg-[#e8f8ff] px-4 py-2 text-sm font-extrabold text-[#0f7c90] transition hover:bg-[#dff5ff] hover:text-[#e02020]"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </nav>
        )}

        {article.learningGoals && article.learningGoals.length > 0 && (
          <div className="mt-8 rounded-2xl border border-[#f0dbad] bg-[#fff6df] p-5">
            <h2 className="text-2xl font-extrabold">What kids can practice</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {article.learningGoals.map((goal) => (
                <li key={goal} className="rounded-xl bg-white px-4 py-3 font-semibold text-[#26394d]">
                  {goal}
                </li>
              ))}
            </ul>
          </div>
        )}

        {article.sections && article.sections.length > 0 && (
          <div className="mt-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-extrabold">{section.heading}</h2>
                {section.videoId && (
                  <div className="mt-4 overflow-hidden rounded-2xl border border-[#d8eef7] bg-black shadow-lg">
                    <iframe
                      src={`https://www.youtube.com/embed/${section.videoId}`}
                      title={section.videoTitle ?? section.heading}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="aspect-video w-full border-0"
                    />
                  </div>
                )}
                <p className="mt-3 text-lg leading-8 text-[#4b5f75]">{section.body}</p>
              </section>
            ))}
          </div>
        )}

        {article.parentTip && (
          <aside className="mt-10 rounded-2xl bg-[#e8f8ff] p-5">
            <h2 className="text-xl font-extrabold">Parent tip</h2>
            <p className="mt-2 leading-7 text-[#395167]">{article.parentTip}</p>
          </aside>
        )}

        {article.callout && (
          <aside className="mt-8 rounded-2xl border-2 border-[#bbf7d0] bg-[#f0fdf4] p-5">
            <h2 className="text-xl font-extrabold">{article.callout.heading}</h2>
            <p className="mt-2 leading-7 text-[#395167]">{article.callout.body}</p>
            <a
              href={article.callout.href}
              className="mt-4 inline-block rounded-full bg-[#15803d] px-5 py-2.5 font-extrabold text-white transition hover:bg-[#166534]"
            >
              {article.callout.linkLabel} <span aria-hidden="true">→</span>
            </a>
          </aside>
        )}

        {article.body && (
          <div
            className="prose mt-10 max-w-none text-lg leading-8 text-[#26394d]"
            dangerouslySetInnerHTML={{ __html: typeof article.body === "string" ? article.body : (article.body as string[]).join("") }}
          />
        )}

        <p className="mt-8 rounded-2xl border border-[#d8eef7] bg-white p-4 text-sm leading-6 text-[#5b6f82]">
          Note: Amare's Big Planet creates educational entertainment for families. This guide is not medical, diagnostic, or therapeutic advice.
        </p>

        <section className="mt-12 border-t border-[#f1dfb8] pt-8">
          <h2 className="text-2xl font-extrabold">Related guides</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to="/articles/$slug"
                params={{ slug: item.slug }}
                className="rounded-2xl border border-[#d8eef7] bg-white p-4 transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-xs font-extrabold uppercase tracking-wide text-[#0f7c90]">{item.category}</span>
                <span className="mt-2 block font-extrabold text-[#102a56]">{item.title}</span>
                <span className="mt-2 block text-sm font-medium leading-6 text-[#5b6f82]">{item.description}</span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
