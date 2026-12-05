import GalleryItem from "./GalleryItem";

interface Artwork {
  id: string;
  slug: string;
  title: string;
  image: string;
  year: number;
  available: boolean;
  featured?: boolean;
}

interface GalleryGridProps {
  artworks: Artwork[];
  emptyMessage?: string;
}

export default function GalleryGrid({ artworks, emptyMessage }: GalleryGridProps) {
  if (artworks.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-text-secondary font-serif text-xl">
          {emptyMessage || "No artworks found."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {artworks.map((artwork, index) => (
        <div
          key={artwork.id}
          className="opacity-0 animate-fade-in"
          style={{
            animationDelay: `${index * 100}ms`,
            animationFillMode: "forwards",
          }}
        >
          <GalleryItem {...artwork} />
        </div>
      ))}
    </div>
  );
}
