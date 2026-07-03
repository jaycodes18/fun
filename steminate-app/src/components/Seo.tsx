import { Helmet } from "react-helmet-async";
import { site, isPlaceholder } from "../lib/config";

const title = "STEMinate Texas — STEM, built by students, across Texas";
const description =
  "STEMinate Texas is the Texas chapter of a student-led STEM nonprofit running free hackathons, workshops, and build nights for high schoolers. We're building the founding team and launching chapters across Texas.";
const ogImage = "/og-image.svg";

/** Document head / social share meta. Managed with react-helmet-async. */
export default function Seo() {
  const org = isPlaceholder(site.parentOrgName) ? undefined : site.parentOrgName;

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "STEMinate Texas",
          description,
          areaServed: "Texas, US",
          ...(org ? { parentOrganization: { "@type": "Organization", name: org } } : {}),
        })}
      </script>
    </Helmet>
  );
}
