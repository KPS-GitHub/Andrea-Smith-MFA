"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface Artwork {
  id: string;
  slug: string;
  title: string;
  image: string;
  year: number;
  available: boolean;
  description: string;
  medium: string;
  dimensions: string;
  price: number;
  category: string;
  stripeLink?: string;
}

interface DetailPanelProps {
  open: boolean;
  onClose: () => void;
  artwork: Artwork;
}

export default function DetailPanel({ open, onClose, artwork }: DetailPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      window.addEventListener("keydown", handleKeyDown);
      // Prevent body scroll
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${artwork.title}`}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-overlay-bg transition-opacity duration-300 ease-in-out" />

      {/* Panel */}
      <div
        ref={panelRef}
        className="relative w-full max-w-content-wide mx-4 max-h-[90vh] bg-bg-primary shadow-lg overflow-y-auto rounded-lg"
        style={{
          animation: "slideUp 350ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-text-secondary hover:text-text-primary transition-colors duration-150 ease-out"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative bg-bg-secondary flex items-center justify-center min-h-[300px] lg:min-h-[500px]">
            <Image
              src={artwork.image}
              alt={artwork.title}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Info */}
          <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-text-primary tracking-tight mb-2">
              {artwork.title}
            </h2>

            <p className="text-sm text-text-tertiary tracking-wider uppercase mb-6">
              {artwork.medium} · {artwork.year}
            </p>

            <div className="w-12 h-[1px] bg-border-default mb-6" />

            <p className="text-text-secondary leading-relaxed mb-6">
              {artwork.description}
            </p>

            {/* Metadata */}
            <div className="mb-6">
              <p className="text-xs text-text-tertiary tracking-wider uppercase mb-1">Dimensions</p>
              <p className="text-sm text-text-secondary">{artwork.dimensions}</p>
            </div>

            {/* Price */}
            <div className="mb-6">
              <p className="text-xs text-text-tertiary tracking-wider uppercase mb-1">Price</p>
              <p className="text-xl text-text-primary font-serif">{formatPrice(artwork.price)}</p>
            </div>

            {/* Status */}
            <div className="mb-8">
              <p className="text-xs text-text-tertiary tracking-wider uppercase mb-1">Availability</p>
              <p
                className={`text-sm font-medium ${
                  artwork.available ? "text-success" : "text-sold"
                }`}
              >
                {artwork.available ? "Available" : "Sold"}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              {artwork.stripeLink && artwork.available && (
                <a
                  href={artwork.stripeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-6 py-3 text-sm font-medium tracking-widest uppercase text-bg-primary bg-accent-primary hover:bg-accent-hover rounded-md transition-colors duration-150 ease-out"
                >
                  Purchase
                </a>
              )}
              <a
                href={`mailto:andrea@example.com?subject=Inquiry: ${encodeURIComponent(artwork.title)}&body=I am interested in ${artwork.title} (${artwork.year}). Please provide more information.`}
                className="flex-1 text-center px-6 py-3 text-sm font-medium tracking-widest uppercase text-accent-primary border border-accent-primary hover:bg-accent-primary hover:text-bg-primary rounded-md transition-colors duration-150 ease-out"
              >
                Inquire
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
