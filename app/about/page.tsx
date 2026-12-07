import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArtworkPlaceholder from "@/components/ArtworkPlaceholder";
import JsonLDSchema from "@/components/JsonLDSchema";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://andreasmithmfa.com";

export const metadata = {
  title: "About & Process — Andrea Smith",
  description:
    "Learn about Andrea Smith's artistic journey, her process with pastel landscapes, and the inspiration behind her work.",
  openGraph: {
    title: "About & Process — Andrea Smith",
    description:
      "Learn about Andrea Smith's artistic journey, her process with pastel landscapes, and the inspiration behind her work.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLDSchema
        type="person"
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Andrea Smith",
          jobTitle: "Visual Artist",
          description: "Contemporary pastel landscape painter known for exploring the interplay between cool blue-green tones and warm yellow, orange, and red accents.",
          url: `${baseUrl}/about`,
          sameAs: ["https://instagram.com", "https://facebook.com"],
        }}
      />
      <Header />

      <main className="pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32 px-4 sm:px-8 lg:px-12 max-w-content mx-auto">
        {/* Page Title */}
        <div className="text-center mb-16 sm:mb-20">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text-primary tracking-tight mb-4">
            About &amp; Process
          </h1>
          <p className="text-text-secondary text-base sm:text-lg max-w-xl mx-auto">
            The story behind the work — from studio to collection.
          </p>
        </div>

        {/* Artist Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-16 sm:mb-20">
          <div className="bg-bg-secondary rounded-lg overflow-hidden shadow-md" style={{ aspectRatio: "4/5" }}>
            <ArtworkPlaceholder
              title="Andrea Smith in the Studio"
              year={2024}
              className="h-full"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="font-serif text-2xl sm:text-3xl text-text-primary tracking-tight mb-6">
              The Artist
            </h2>
            <div className="text-text-secondary leading-relaxed space-y-4">
              <p>
                Andrea Smith is a contemporary painter known for her evocative pastel landscapes that capture the quiet,
                transient moments of natural light. Her work explores the subtle interplay between cool blue-green
                foundations and warm accents of yellow, orange, and red — the kind of color shifts that happen in the
                space between dawn and full daylight.
              </p>
              <p>
                Growing up along the Pacific coast, Andrea developed an early sensitivity to the way light moves across
                land and water. This sensitivity became the foundation of her artistic practice, which spans over a
                decade of plein air studies and studio paintings.
              </p>
              <p>
                Her work has been exhibited in galleries across the Pacific Northwest and is held in private collections
                throughout North America. She is currently completing her MFA, with her thesis series focusing on the
                changing light patterns of coastal and mountain landscapes.
              </p>
            </div>
          </div>
        </div>

        {/* Process */}
        <div className="mb-16 sm:mb-20">
          <h2 className="font-serif text-2xl sm:text-3xl text-text-primary tracking-tight text-center mb-10 sm:mb-12">
            The Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-bg-secondary">
                <svg className="w-6 h-6 text-accent-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-text-primary tracking-tight mb-3">
                Plein Air Studies
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Andrea begins each piece with on-location plein air studies, capturing the immediate sensation of light
                and atmosphere directly from nature. These studies are essential to the final work.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-bg-secondary">
                <svg className="w-6 h-6 text-accent-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-text-primary tracking-tight mb-3">
                Studio Refinement
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Back in the studio, Andrea refines the studies into finished works, deepening color relationships and
                building layers of pastel to achieve the luminous quality her work is known for.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-bg-secondary">
                <svg className="w-6 h-6 text-accent-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
              </div>
              <h3 className="font-serif text-xl text-text-primary tracking-tight mb-3">
                Documentation
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Each finished piece is photographed and documented. Andrea manages her collection through the Sanity CMS,
                keeping pricing and availability current for collectors and galleries.
              </p>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl text-text-primary tracking-tight mb-8">
            Education &amp; Exhibitions
          </h2>
          <div className="text-text-secondary leading-relaxed space-y-3">
            <p><strong className="text-text-primary">MFA</strong> — Pacific Northwest College of Art (in progress)</p>
            <p><strong className="text-text-primary">BFA</strong> — University of Washington, Art &amp; Art History</p>
            <p><strong className="text-text-primary">Selected Exhibitions</strong> — Group shows at the Portland Art Museum, Seattle Contemporary, and the Olympic Arts Center</p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
