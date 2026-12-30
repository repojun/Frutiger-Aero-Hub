import "./Updates.scss";
import { Helmet } from "react-helmet-async";

export default function Updates() {
  return (
    <>
      <Helmet>
        <title>Updates Frutiger Aero - Peaceful Nature & Digital Serenity</title>

        <meta name="description" content="Experience Frutiger Aero mindfulness, peace and a moment to help yourself calm down" />

        <link rel="canonical" href="https://frutiger-aero.online/Updates" />

        <meta property="og:title" content="Updates Frutiger Aero - Peaceful Nature & Digital Serenity" />
        <meta property="og:description" content="Experience Frutiger Aero mindfulness, peace and a moment to help yourself calm down." />
        <meta property="og:image" content="https://frutiger-aero.online/og/OpenGraph.png" />
        <meta property="og:url" content="https://frutiger-aero.online/Updates" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Frutiger Aero Hub" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Frutiger Aero Updates" />
        <meta name="twitter:description" content="Experience Frutiger Aero mindfulness, peace and a moment to help yourself calm down." />
        <meta name="twitter:image" content="https://frutiger-aero.online/og/OpenGraph.png" />

        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#7fd1ff" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": "https://frutiger-aero.online/Updates#webpage",
            name: "Updates",
            url: "https://frutiger-aero.online/Updates",
            description: "Experience Frutiger Aero mindfulness, peace and a moment to help yourself calm down.",
            isPartOf: {
              "@id": "https://frutiger-aero.online/#website",
            },
            publisher: {
              "@type": "Organization",
              "@id": "https://frutiger-aero.online/#website",
              name: "Frutiger Aero Hub",
            },
          })}
        </script>
      </Helmet>
      <div className="main-title">
        <h1>Updates</h1>
      </div>
      <div className="divider"></div>
      <div>updates</div>
    </>
  );
}
