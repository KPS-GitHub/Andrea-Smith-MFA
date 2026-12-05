"use client";

import Image from "next/image";
import { useState } from "react";
import ArtworkPlaceholder from "./ArtworkPlaceholder";

interface ArtworkImageClientProps {
  image: string;
  title: string;
}

export default function ArtworkImageClient({ image, title }: ArtworkImageClientProps) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <div className="bg-bg-secondary rounded-lg overflow-hidden" style={{ aspectRatio: "4/5" }}>
        <ArtworkPlaceholder
          title={title}
          year={new Date().getFullYear()}
          className="h-full"
        />
      </div>
    );
  }

  return (
    <div className="relative bg-bg-secondary rounded-lg overflow-hidden" style={{ aspectRatio: "4/5" }}>
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover"
        priority
        onError={() => setImageError(true)}
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
    </div>
  );
}
