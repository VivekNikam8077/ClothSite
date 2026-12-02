"use client";

import { useEffect, useState } from "react";
import { getContactInfo, ContactInfo } from "@/lib/store";

export default function ContactPage() {
  const [info, setInfo] = useState<ContactInfo | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setInfo(getContactInfo());
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  }

  if (!info) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: "#c2185b" }}>
          Contact Us 💌
        </h1>
        <p className="text-lg" style={{ color: "#e91e8c" }}>
          We'd love to hear from you. Reach out anytime!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Contact info card */}
        <div className="md:col-span-2 flex flex-col gap-5">
          <div
            className="rounded-2xl p-6 text-white shadow-md"
            style={{ background: "linear-gradient(135deg, #f06292, #c2185b)" }}
          >
            <h2 className="font-bold text-xl mb-6">Get in Touch 🌸</h2>
            <div className="flex flex-col gap-5">
              {/* Email */}
              <div className="flex items-start gap-3">
                <span className="mt-0.5 w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </span>
                <div>
                  <p className="text-pink-200 text-xs uppercase tracking-wide mb-0.5">Email</p>
                  <a href={`mailto:${info.email}`} className="font-semibold hover:underline break-all">
                    {info.email}
                  </a>
                </div>
              </div>
              {/* Phone */}
              <div className="flex items-start gap-3">
                <span className="mt-0.5 w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </span>
                <div>
                  <p className="text-pink-200 text-xs uppercase tracking-wide mb-0.5">Phone</p>
                  <a href={`tel:${info.phone}`} className="font-semibold hover:underline">
                    {info.phone}
                  </a>
                </div>
              </div>
              {/* Address */}
              <div className="flex items-start gap-3">
                <span className="mt-0.5 w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </span>
                <div>
                  <p className="text-pink-200 text-xs uppercase tracking-wide mb-0.5">Address</p>
                  <p className="font-semibold leading-snug">{info.address}</p>
                </div>
              </div>
              {/* Hours */}
              <div className="flex items-start gap-3">
                <span className="mt-0.5 w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <div>
                  <p className="text-pink-200 text-xs uppercase tracking-wide mb-0.5">Support Hours</p>
                  <p className="font-semibold">{info.supportHours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact form */}
        <div
          className="md:col-span-3 rounded-2xl border shadow-sm p-6 md:p-8"
          style={{ background: "#fff", borderColor: "#fce4ec" }}
        >
          <h2 className="font-bold text-xl mb-6" style={{ color: "#c2185b" }}>
            Send a Message 💕
          </h2>
          {sent ? (
            <div className="flex flex-col items-center justify-center py-12 gap-3 text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-2 text-3xl"
                style={{ background: "#fce4ec" }}
              >
                💌
              </div>
              <h3 className="font-bold text-lg" style={{ color: "#c2185b" }}>Message Sent!</h3>
              <p style={{ color: "#e91e8c" }}>We'll get back to you as soon as possible.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#c2185b" }}>
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl border text-sm transition outline-none"
                  style={{ borderColor: "#fce4ec" }}
                  onFocus={(e) => (e.target.style.borderColor = "#e91e8c")}
                  onBlur={(e) => (e.target.style.borderColor = "#fce4ec")}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#c2185b" }}>
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl border text-sm transition outline-none"
                  style={{ borderColor: "#fce4ec" }}
                  onFocus={(e) => (e.target.style.borderColor = "#e91e8c")}
                  onBlur={(e) => (e.target.style.borderColor = "#fce4ec")}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#c2185b" }}>
                  Message
                </label>
                <textarea
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help you?"
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border text-sm transition resize-none outline-none"
                  style={{ borderColor: "#fce4ec" }}
                  onFocus={(e) => (e.target.style.borderColor = "#e91e8c")}
                  onBlur={(e) => (e.target.style.borderColor = "#fce4ec")}
                />
              </div>
              <button
                type="submit"
                className="w-full text-white font-semibold py-3 rounded-xl shadow-md flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #f06292, #c2185b)" }}
              >
                Send Message
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
