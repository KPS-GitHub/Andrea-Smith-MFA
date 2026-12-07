"use client";

import { useState, FormEvent } from "react";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Failed to send message");
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Contact form"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-overlay-bg transition-opacity duration-300 ease-in-out"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="relative w-full max-w-lg bg-bg-primary shadow-lg rounded-lg overflow-y-auto"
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

        {submitted ? (
          <div className="p-8 sm:p-10 text-center">
            <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-success/10">
              <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h2 className="font-serif text-2xl text-text-primary tracking-tight mb-2">
              Message Sent
            </h2>
            <p className="text-text-secondary mb-6">
              Thank you for reaching out. Andrea will respond within 1–2 business days.
            </p>
            <button
              onClick={onClose}
              className="px-8 py-3 text-sm font-medium tracking-widest uppercase text-bg-primary bg-accent-primary hover:bg-accent-hover rounded-md transition-colors duration-150 ease-out"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-text-primary tracking-tight mb-1">
              Get in Touch
            </h2>
            <p className="text-sm text-text-secondary mb-6">
              Fill out the form below and I&apos;ll get back to you soon.
            </p>

            {error && (
              <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Name */}
            <div className="mb-4">
              <label htmlFor="name" className="block text-xs text-text-tertiary tracking-wider uppercase mb-1.5">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 text-sm bg-bg-secondary border border-border-default rounded-md focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-bg-primary transition-shadow duration-150 ease-out"
                placeholder="Your name"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label htmlFor="email" className="block text-xs text-text-tertiary tracking-wider uppercase mb-1.5">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 text-sm bg-bg-secondary border border-border-default rounded-md focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-bg-primary transition-shadow duration-150 ease-out"
                placeholder="your@email.com"
              />
            </div>

            {/* Subject */}
            <div className="mb-4">
              <label htmlFor="subject" className="block text-xs text-text-tertiary tracking-wider uppercase mb-1.5">
                Subject
              </label>
              <select
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 text-sm bg-bg-secondary border border-border-default rounded-md focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-bg-primary transition-shadow duration-150 ease-out"
              >
                <option value="">Select a topic</option>
                <option value="Purchase Inquiry">Purchase Inquiry</option>
                <option value="Prints">Prints</option>
                <option value="Commission">Commission Request</option>
                <option value="Exhibition">Exhibition / Gallery</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Message */}
            <div className="mb-6">
              <label htmlFor="message" className="block text-xs text-text-tertiary tracking-wider uppercase mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 text-sm bg-bg-secondary border border-border-default rounded-md focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-bg-primary transition-shadow duration-150 ease-out resize-none"
                placeholder="Tell me about your interest..."
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 text-sm font-medium tracking-widest uppercase text-bg-primary bg-accent-primary hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-colors duration-150 ease-out"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}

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
    </div>
  );
}
