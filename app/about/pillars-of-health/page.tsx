import { AboutNavigation } from "@/components/layout/about-pages/about-navigation";
import Pillars from "@/components/layout/about-pages/pillars";
import { SanityImage } from "@/components/shared/sanity-image";
import { buildPageMetadata } from "@/lib/page-metadata";
import { PILLARS_OF_HEALTH_QUERY_RESULT } from "@/sanity.types";
import { sanityFetch } from "@/sanity/lib/client";
import { PILLARS_OF_HEALTH_QUERY } from "@/sanity/lib/queries";

export default async function PillarsofHealth() {
  const pillarsOfHealth = await sanityFetch<PILLARS_OF_HEALTH_QUERY_RESULT>({
    query: PILLARS_OF_HEALTH_QUERY,
  });

  if (!pillarsOfHealth) {
    return null;
  }

  const { heroSection } = pillarsOfHealth;

  return (
    <>
      {/* The same hero as /about/b-corp: `fill`, so the Studio's hotspot counts. */}
      <div className="relative h-[400px] w-full md:h-[550px]">
        <SanityImage
          fill
          priority
          sizes="100vw"
          source={heroSection?.heroImage?.imageSource}
          src={heroSection?.heroImage?.image || ""}
          alt={heroSection?.heroImage?.alt || ""}
          className="object-cover"
        />
      </div>
      <AboutNavigation />
      <section className="container flex flex-col gap-8 py-14 md:gap-20 md:py-20">
        <div className="space-y-4 font-light md:text-center">
          <h1 className="text-2xl md:text-4xl">{heroSection?.heroTitle}</h1>
          <p className="max-w-[80ch] text-pretty italic md:mx-auto md:text-balance md:text-2xl">
            {heroSection?.heroParagraph}
          </p>
        </div>
        <Pillars pillarsOfHealth={pillarsOfHealth} />
      </section>
    </>
  );
}

export async function generateMetadata() {
  const pillarsOfHealth = await sanityFetch<PILLARS_OF_HEALTH_QUERY_RESULT>({
    query: PILLARS_OF_HEALTH_QUERY,
  });

  const { seo, heroSection } = pillarsOfHealth!;

  return buildPageMetadata(seo, {
    path: "/about/pillars-of-health",
    image: heroSection?.heroImage?.image
      ? {
          asset: { url: heroSection.heroImage.image },
          alt: heroSection.heroImage.alt ?? undefined,
        }
      : undefined,
  });
}
