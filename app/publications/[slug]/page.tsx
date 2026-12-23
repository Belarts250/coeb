import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Navigation, UtilityBar } from "@/components/SiteChrome";
import { publicationsList } from "@/lib/publications";

type PublicationPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return publicationsList.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PublicationPageProps) {
  const { slug } = await params;
  const publication = publicationsList.find((item) => item.slug === slug);

  if (!publication) return {};

  return {
    title: `${publication.title} | CoEB`,
    description: publication.summary,
  };
}

export default async function PublicationDetailPage({ params }: PublicationPageProps) {
  const { slug } = await params;
  const publication = publicationsList.find((item) => item.slug === slug);

  if (!publication) notFound();

  const related = publicationsList.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <main className="page">
      <UtilityBar />
      <Navigation />

      <article className="article-page">
        <Link className="article-back" href="/publications">
          ← BACK TO PUBLICATIONS &amp; REPORTS
        </Link>
        <p className="article-kicker">{publication.category}</p>
        <h1>{publication.title}</h1>
        <p className="article-date">
          {publication.year} · {publication.authors}
        </p>

        <div className="pub-detail-box">
          <h2>Overview</h2>
          <p>{publication.summary}</p>
          <h3>Key Highlights</h3>
          <ul className="pub-highlights">
            {publication.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>

        <div className="article-publisher">
          <span>
            <strong>CoEB</strong>
            <small>PUBLISHER · UNIVERSITY OF RWANDA</small>
          </span>
          <Link href="/publications">View all publications →</Link>
        </div>

        <section className="pub-related" aria-label="More publications">
          <h3>More Publications &amp; Reports</h3>
          <div className="report-list">
            {related.map((item) => (
              <Link href={`/publications/${item.slug}`} key={item.slug}>
                <span>{item.title}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
      </article>

      <Footer />
    </main>
  );
}
