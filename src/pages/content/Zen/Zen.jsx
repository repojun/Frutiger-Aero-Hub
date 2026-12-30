import "./Zen.scss";
import { Helmet } from "react-helmet-async";

export default function Zen() {
  return (
    <>
      <Helmet>
        <title>Zen Frutiger Aero - Peaceful Nature & Digital Serenity</title>

        <meta name="description" content="Experience Frutiger Aero mindfulness, peace and a moment to help yourself calm down" />

        <link rel="canonical" href="https://frutiger-aero.online/zen" />

        <meta property="og:title" content="Zen Frutiger Aero - Peaceful Nature & Digital Serenity" />
        <meta property="og:description" content="Experience Frutiger Aero mindfulness, peace and a moment to help yourself calm down." />
        <meta property="og:image" content="https://frutiger-aero.online/og/OpenGraph.png" />
        <meta property="og:url" content="https://frutiger-aero.online/zen" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Frutiger Aero Hub" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Frutiger Aero Zen" />
        <meta name="twitter:description" content="Experience Frutiger Aero mindfulness, peace and a moment to help yourself calm down." />
        <meta name="twitter:image" content="https://frutiger-aero.online/og/OpenGraph.png" />

        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#7fd1ff" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": "https://frutiger-aero.online/zen#webpage",
            name: "Zen",
            url: "https://frutiger-aero.online/zen",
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
        <h1>Zen</h1>
      </div>
      <div className="divider"></div>
      <div
        onClick={() => {
          console.log("open breathing");
        }}
      >
        Enter Tranquility
      </div>
    </>
  );
}
