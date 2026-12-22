"use client";

import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setContactOpen(false);
    }, 1500);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 flex h-20 items-center justify-between bg-[#3ebfff]/95 px-6 backdrop-blur-md md:h-24 md:px-12">
        <a
          href="#"
          className="text-2xl font-extrabold lowercase tracking-tight text-white md:text-3xl"
        >
          sunnyside
        </a>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-8 font-semibold text-white md:flex">
          <li>
            <a href="#about" className="transition hover:opacity-80">
              About
            </a>
          </li>
          <li>
            <a href="#services" className="transition hover:opacity-80">
              Services
            </a>
          </li>
          <li>
            <a href="#projects" className="transition hover:opacity-80">
              Projects
            </a>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="cursor-pointer rounded-full bg-white px-7 py-3 text-xs font-extrabold uppercase tracking-wider text-slate-900 transition hover:bg-white/25 hover:text-white"
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle Menu"
          className="flex flex-col gap-1.5 p-2 md:hidden"
        >
          <span className="h-0.5 w-6 bg-white" />
          <span className="h-0.5 w-6 bg-white" />
          <span className="h-0.5 w-6 bg-white" />
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="fixed inset-x-6 top-24 z-50 flex flex-col items-center gap-6 bg-white py-8 text-lg font-semibold text-slate-600 shadow-2xl md:hidden">
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="#services" onClick={() => setMenuOpen(false)}>
            Services
          </a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setContactOpen(true);
            }}
            className="rounded-full bg-[#fad400] px-8 py-3 text-sm font-extrabold uppercase text-slate-900"
          >
            Contact
          </button>
        </div>
      )}

      {/* Contact Modal */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-black text-slate-800">
                Contact Sunnyside
              </h3>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="cursor-pointer text-xl font-bold text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            {sent ? (
              <p className="py-10 text-center text-base font-bold text-emerald-600">
                Message sent! We&apos;ll get back to you soon.
              </p>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-4 space-y-3">
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none focus:border-[#3ebfff]"
                />
                <input
                  required
                  type="email"
                  placeholder="Email address"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none focus:border-[#3ebfff]"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Tell us about your brand..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none focus:border-[#3ebfff]"
                />
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#3ebfff] py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:brightness-95"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Header;
