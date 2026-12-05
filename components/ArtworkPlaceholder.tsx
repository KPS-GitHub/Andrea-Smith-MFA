"use client";

import { useState } from "react";

interface ArtworkPlaceholderProps {
  title: string;
  year: number;
  href?: string;
  className?: string;
}

export default function ArtworkPlaceholder({ title, year, href, className = "" }: ArtworkPlaceholderProps) {
  const [isHovered, setIsHovered] = useState(false);

  if (href) {
    return (
      <a
        href={href}
        className={`group block relative overflow-hidden rounded-md bg-bg-tertiary shadow-md hover:shadow-sm transition-shadow duration-200 ease-hover ${className}`}
        style={{ aspectRatio: "4/5" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={`View details for ${title}`}
      >
        {/* Placeholder background */}
        <div className="absolute inset-0 bg-gradient-to-br from-bg-secondary via-bg-tertiary to-bg-secondary" />

        {/* Decorative abstract shapes */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-accent-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-1/3 h-1/3 bg-accent-hover/20 rounded-full blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full p-6 text-center">
          <svg
            className="w-12 h-12 text-text-tertiary/40 mb-4 transition-transform duration-300 ease-hover group-hover:scale-110"
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>

          <h3 className="font-serif text-lg text-text-primary tracking-tight mb-2">{title}</h3>
          <p className="text-xs text-text-tertiary tracking-wider uppercase mb-4">{year}</p>

          <div
            className={`inline-flex items-center gap-2 text-sm text-accent-primary transition-all duration-300 ease-in-out ${
              isHovered ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            <span>View Details</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </div>
      </a>
    );
  }

  // Without link - just display placeholder
  return (
    <div
      className={`relative overflow-hidden rounded-md bg-bg-tertiary shadow-md ${className}`}
      style={{ aspectRatio: "4/5" }}
    >
      {/* Placeholder background */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg-secondary via-bg-tertiary to-bg-secondary" />

      {/* Decorative abstract shapes */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-accent-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-1/3 h-1/3 bg-accent-hover/20 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full p-6 text-center">
        <svg
          className="w-12 h-12 text-text-tertiary/40 mb-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
          />
        </svg>

        <h3 className="font-serif text-lg text-text-primary tracking-tight mb-2">{title}</h3>
        <p className="text-xs text-text-tertiary tracking-wider uppercase">{year}</p>
      </div>
    </div>
  );
}
