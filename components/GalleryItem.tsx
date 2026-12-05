"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import DetailPanel from "./DetailPanel";
import ArtworkPlaceholder from "./ArtworkPlaceholder";

interface GalleryItemProps {
  id: string;
  slug: string;
  title: string;
  image: string;
  year: number;
  available: boolean;
  featured?: boolean;
}

function isDataUri(url: string): boolean {
  return url.startsWith("data:");
}

export default function GalleryItem({
  id,
  slug,
  title,
  image,
  year,
  available,
  featured,
}: GalleryItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(true);

  return (
    <>
      {imgLoaded && !isDataUri(image) ? (
        <Link
          href={`/gallery/${slug}`}
          className="group block relative overflow-hidden rounded-md bg-bg-tertiary shadow-md hover:shadow-sm transition-shadow duration-200 ease-hover"
          style={{ aspectRatio: "4/5" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={(e) => {
            e.preventDefault();
            setPanelOpen(true);
          }}
          aria-label={`View details for ${title}`}
        >
          {/* Image */}
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={`object-cover transition-transform duration-200 ease-hover ${
                isHovered ? "scale-102" : "scale-100"
              }`}
              placeholder="blur"
              loading="lazy"
              onError={() => setImgLoaded(false)}
            />
          </div>

          {/* Overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-text-primary/60 via-transparent to-transparent transition-opacity duration-300 ease-in-out ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Title overlay */}
          <div
            className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 ease-in-out ${
              isHovered ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            <h3 className="font-serif text-lg text-text-inverse tracking-tight">
              {title}
            </h3>
            <p className="text-xs text-text-inverse/80 tracking-wider uppercase mt-1">
              {year}
            </p>
          </div>

          {/* Featured badge */}
          {featured && (
            <span className="absolute top-3 left-3 px-2 py-1 text-[10px] font-medium tracking-widest uppercase text-bg-primary bg-accent-primary rounded-sm">
              Featured
            </span>
          )}

          {/* Availability indicator */}
          {!available && (
            <div className="absolute top-3 right-3 px-2 py-1 text-[10px] font-medium tracking-widest uppercase text-bg-primary bg-sold rounded-sm">
              Sold
            </div>
          )}
        </Link>
      ) : (
        <ArtworkPlaceholder
          title={title}
          year={year}
          href={`/gallery/${slug}`}
          className="shadow-md"
        />
      )}

      {/* Detail Panel */}
      <DetailPanel
        open={panelOpen}
        onClose={() => setPanelOpen(false)}
        artwork={{
          id,
          slug,
          title,
          image,
          year,
          available,
          description: "",
          medium: "",
          dimensions: "",
          price: 0,
          category: "",
          stripeLink: "",
        }}
      />
    </>
  );
}
