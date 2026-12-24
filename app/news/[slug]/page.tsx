import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleAnimations } from "@/components/ArticleAnimations";
import { Footer, Navigation, UtilityBar } from "@/components/SiteChrome";
import { newsArticles } from "@/lib/news";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return newsArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);

  if (!article) return {};

  return {
    title: `${article.title} | CoEB`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);

  if (!article) notFound();

  return (
    <main className="page">
      <UtilityBar />
      <Navigation />
      <ArticleAnimations />

      <article className="article-page">
        <Link className="article-back" href="/#news">← BACK TO LATEST FROM CoEB</Link>
        <p className="article-kicker">{article.category}</p>
        <h1>{article.title}</h1>
        <p className="article-date">{article.date}</p>
        <div className="article-feature-image">
          <Image src={article.image} alt={article.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 900px" />
        </div>
        <div className="article-content">
          <p>{article.excerpt}</p>
        </div>
        <div className="article-publisher">
          <span><strong>CoEB</strong><small>PUBLISHER</small></span>
          <Link href="/#news">More from CoEB →</Link>
        </div>
      </article>

      <Footer />
    </main>
  );
}
