import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="font-serif text-6xl sm:text-8xl text-text-tertiary mb-6">404</h1>
        <h2 className="font-serif text-2xl sm:text-3xl text-text-primary tracking-tight mb-4">
          Artwork Not Found
        </h2>
        <p className="text-text-secondary mb-8">
          The piece you&apos;re looking for may have been sold or removed. Browse the full collection below.
        </p>
        <Link
          href="/gallery"
          className="inline-block px-8 py-3 text-sm font-medium tracking-widest uppercase text-bg-primary bg-accent-primary hover:bg-accent-hover rounded-md transition-colors duration-150 ease-out"
        >
          Browse Gallery
        </Link>
      </div>
    </div>
  );
}
