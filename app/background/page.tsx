import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer, Navigation, UtilityBar } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Background | CoEB",
  description:
    "History and background of the Center of Excellence in Biodiversity and Natural Resource Management (CoEB) at the University of Rwanda.",
};

export default function BackgroundPage() {
  return (
    <main className="page">
      <UtilityBar />
      <Navigation />

      <section className="subpage-banner">
        <div className="subpage-banner-inner">
          <span className="eyebrow">OUR HISTORY</span>
          <h1>Background</h1>
          <p>
            From the 2007 International Research Conference on Biodiversity in Kigali to a UNESCO Category 2 Centre hosted at the University of Rwanda-Huye campus.
          </p>
        </div>
      </section>

      <section className="content-section editorial-section" id="background">
        <div className="editorial-layout editorial-layout-reverse">
          <figure className="editorial-media campus-media">
            <div className="editorial-image-wrap">
              <Image
                src="/images/coeb-campus-placeholder.jpg"
                alt="Center of Excellence in Biodiversity and Natural Resource Management campus in Rwanda"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 420px"
              />
            </div>
            <figcaption className="editorial-caption">
              <strong>CoEB Hub · University of Rwanda</strong>
              <span>Huye Campus · National Herbarium, Zoological Collection &amp; RBIS</span>
            </figcaption>
          </figure>

          <div className="editorial-body">
            <p>
              The idea for the creation of a Center of Excellence in Biodiversity originated from the first International Research Conference on Biodiversity, which took place in Kigali in July 2007. During his speech at this conference, His Excellence the President of the Republic of Rwanda introduced the idea of the Center of Excellence in Biodiversity and Natural Resource Management. As quoted in his original message:{" "}
              <em className="editorial-quote-inline">
                <strong>
                  “We also require effective and efficient institutions, with the appropriate human and physical infrastructure...Another key imperative is the scientific and research capacities to continuously monitor, create new knowledge, as well as generate innovative solutions.”
                </strong>
              </em>{" "}
              He also specifically mentioned the concept of a Centre of Excellence creation when he stated{" "}
              <em className="editorial-quote-inline">
                <strong>
                  “Explore the possibility of establishing a centre of excellence in biodiversity and natural resources management for this region.”
                </strong>
              </em>{" "}
              Since then, many initiatives have been undertaken and some achievements realized. Notably, a steering committee for the Center was established, appointment of focal points from each node institution, appointment of a coordinator and assistant, creation of a physical address, and trainings of stakeholders in taxonomy and bioinformatics were accomplished. An office for the CoE hub was established and is hosted inside the premises of the University of Rwanda-Huye campus. In 2017, the first director was appointed and in 2019 the first deputy director was appointed. Now the centre is managing the Rwanda National Herbarium, Zoological Collection and Rwanda Biodiversity Information System. It is also serving different community outreach activities to both governmental and non-governmental organizations.
            </p>
            <div>
              <Link className="text-link" href="/#director-message">
                ← Read the Director&apos;s Welcome Message
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
