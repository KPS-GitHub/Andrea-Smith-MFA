interface JsonLDSchemaProps {
  type: "organization" | "person" | "artwork" | "webpage";
  data: Record<string, unknown>;
}

export default function JsonLDSchema({ type, data }: JsonLDSchemaProps) {
  const jsonLD = {
    "@context": "https://schema.org",
    "@type": type,
    ...data,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLD) }}
    />
  );
}
