"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import JsonLDSchema from "@/components/JsonLDSchema";
import { useState } from "react";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://andreasmithmfa.com";

import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return {
    title: "Contact — Andrea Smith",
    description:
      "Get in touch with Andrea Smith to inquire about purchasing original artwork, prints, or commissions.",
    openGraph: {
      title: "Contact — Andrea Smith",
      description:
        "Get in touch with Andrea Smith to inquire about purchasing original artwork, prints, or commissions.",
      type: "website",
    },
  };
}

export default function ContactPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <JsonLDSchema
        type="webpage"
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Contact — Andrea Smith",
          description: "Get in touch with Andrea Smith to inquire about purchasing original artwork, prints, or commissions.",
          url: `${baseUrl}/contact`,
          about: {
            "@type": "Person",
            name: "Andrea Smith",
            url: `${baseUrl}/about`,
          },
        }}
      />
      <Header />

      <main className="pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32 px-4 sm:px-8 lg:px-12 max-w-content mx-auto">
        {/* Page Title */}
        <div className="text-center mb-16 sm:mb-20">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text-primary tracking-tight mb-4">
            Contact
          </h1>
          <p className="text-text-secondary text-base sm:text-lg max-w-xl mx-auto">
            Interested in a piece or have a question? I&apos;d love to hear from you.
          </p>
        </div>

        {/* Contact Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mb-16 sm:mb-20">
          {/* Email */}
          <div className="text-center p-6 bg-bg-secondary rounded-lg">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-bg-tertiary">
              <svg className="w-6 h-6 text-accent-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25v-10.5a2.25 2.25 0 012.25-2.25h15a2.25 2.25 0 012.25 2.25z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75l-8.5 6.25-8.5-6.25" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-text-primary tracking-tight mb-2">
              Email
            </h3>
            <a
              href="mailto:andrea@example.com"
              className="text-sm text-accent-primary hover:text-accent-hover transition-colors duration-150 ease-out"
            >
              andrea@example.com
            </a>
          </div>

          {/* Social */}
          <div className="text-center p-6 bg-bg-secondary rounded-lg">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-bg-tertiary">
              <svg className="w-6 h-6 text-accent-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-text-primary tracking-tight mb-2">
              Follow on Instagram
            </h3>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-accent-primary hover:text-accent-hover transition-colors duration-150 ease-out"
            >
              @andrea.smith.art
            </a>
          </div>

          {/* Studio Visits */}
          <div className="text-center p-6 bg-bg-secondary rounded-lg">
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-bg-tertiary">
              <svg className="w-6 h-6 text-accent-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-text-primary tracking-tight mb-2">
              Studio Visits
            </h3>
            <p className="text-sm text-text-secondary">
              By appointment
            </p>
          </div>
        </div>

        {/* Contact CTA Button */}
        <div className="text-center">
          <button
            onClick={() => setModalOpen(true)}
            className="inline-block px-10 py-4 text-sm font-medium tracking-widest uppercase text-bg-primary bg-accent-primary hover:bg-accent-hover rounded-md transition-colors duration-150 ease-out"
          >
            Send a Message
          </button>
          <p className="text-xs text-text-tertiary mt-4">
            I typically respond within 1–2 business days.
          </p>
        </div>
      </main>

      <Footer />

      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
