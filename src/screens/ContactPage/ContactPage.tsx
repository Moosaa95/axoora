import { useState } from "react";

import { ArrowUpRight, Clock, Mail, Menu, Phone, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "../../components/ui/button";
import { socialLinks, getStoreUrl } from "../../lib/links";

const navItems = ["How It Works", "About", "FAQ", "Contact Us"];

export const ContactPage = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch(
        "https://api.usesendcore.com/api/v1/emails/send",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": import.meta.env.VITE_SENDCORE_API_KEY,
          },
          body: JSON.stringify({
            from: formData.email,
            to: import.meta.env.VITE_SENDCORE_TO_EMAIL,
            subject: `New Contact from ${formData.name}`,
            replyTo: formData.email,
            html: `
            <div style="font-family: sans-serif; padding: 20px;">
              <h2 style="color: #0F0F0F;">New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${formData.name}</p>
              <p><strong>Email:</strong> ${formData.email}</p>
              <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
              <p><strong>Message:</strong></p>
              <p style="white-space: pre-wrap;">${formData.message}</p>
            </div>
          `,
            text: `New Contact Form Submission\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
          }),
        },
      );

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(
          data.message || data.error || `Failed to send (${res.status})`,
        );
      }

      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="w-full bg-[#f9fafc] min-h-screen">
      {/* ── NAVBAR ─────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-[#f9fafc] py-6 sm:py-8 lg:py-10">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{
            backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px)`,
            backgroundSize: "48px 100%",
          }}
        />
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col px-4 sm:px-6 lg:px-12">
          <header className="w-full">
            <nav className="flex h-[68px] w-full items-center justify-between gap-6 rounded-full bg-[#020F2E] pl-8 pr-3 shadow-xl max-w-[1200px] mx-auto border border-white/5">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => {
                    navigate("/");
                    setTimeout(
                      () => window.scrollTo({ top: 0, behavior: "smooth" }),
                      50,
                    );
                  }}
                  aria-label="Axoora home"
                  className="bg-transparent border-0 p-0 cursor-pointer">
                  <img
                    className="h-[30px] w-auto shrink-0 select-none"
                    alt="axoora logo"
                    src="/logo-white.svg"
                  />
                </button>
              </div>
              <ul className="hidden flex-1 items-center justify-center gap-8 lg:gap-10 lg:flex">
                {navItems.map((item) => (
                  <li key={item}>
                    {item === "Contact Us" ? (
                      <Link
                        to="/contact"
                        className="text-[13.5px] font-semibold tracking-[0.1px] text-white transition-colors hover:text-white/80 font-sans border-b border-white/60 pb-0.5">
                        {item}
                      </Link>
                    ) : item === "About" ? (
                      <Link
                        to="/about"
                        className="text-[13.5px] font-normal tracking-[0.1px] text-gray-300 transition-colors hover:text-white font-sans">
                        {item}
                      </Link>
                    ) : (
                      <Link
                        to={
                          item === "How It Works"
                            ? "/#how-it-works"
                            : `/#${item.toLowerCase().replace(/\s+/g, "-")}`
                        }
                        className="text-[13.5px] font-normal tracking-[0.1px] text-gray-300 transition-colors hover:text-white font-sans">
                        {item}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 lg:gap-3">
                <Button
                  asChild
                  className="flex h-[36px] lg:h-[44px] shrink-0 rounded-full bg-[#0D95FE] px-4 lg:px-6 hover:bg-[#0D95FE]/95 transition-all duration-300 font-bold text-white shadow-md text-[12px] lg:text-[13px] items-center gap-1.5 border-0 tracking-wide">
                  <a href={getStoreUrl()} target="_blank" rel="noopener noreferrer">
                    <span>Try it now</span>
                    <ArrowUpRight className="h-4 w-4 lg:h-4.5 lg:w-4.5 stroke-[2.8]" />
                  </a>
                </Button>
                <button
                  type="button"
                  className="flex lg:hidden items-center justify-center p-1.5 text-white hover:bg-white/10 rounded-full transition-colors"
                  onClick={() => setIsMobileMenuOpen(true)}>
                  <Menu className="w-6 h-6" />
                </button>
              </div>
            </nav>
          </header>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[100] flex justify-end lg:hidden">
            <div
              className="absolute inset-0 bg-black/50 transition-opacity"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div className="relative w-[75%] max-w-sm bg-white h-full flex flex-col pt-8 px-8 pb-12 shadow-2xl animate-in slide-in-from-right duration-300 border-l-4 border-[#0D95FE]">
              <div className="flex justify-end mb-12">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 border border-gray-800 rounded-full text-gray-800 hover:bg-gray-100 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ul className="flex flex-col gap-10 flex-1 mt-4">
                {navItems.map((item) => (
                  <li key={item}>
                    {item === "Contact Us" ? (
                      <Link
                        to="/contact"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-[#0D95FE] font-sans text-[17px] font-semibold border-b-2 border-[#0D95FE] pb-1">
                        {item}
                      </Link>
                    ) : item === "About" ? (
                      <Link
                        to="/about"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-gray-800 font-sans text-[17px] font-normal">
                        {item}
                      </Link>
                    ) : (
                      <Link
                        to={`/#${item.toLowerCase().replace(/\s+/g, "-")}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-gray-800 font-sans text-[17px] font-normal">
                        {item}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <Button
                  asChild
                  className="w-auto inline-flex h-[42px] rounded-full bg-[#0D95FE] px-7 hover:bg-[#0D95FE]/95 font-medium text-white shadow-md text-[13px] items-center justify-center gap-1.5 border-0">
                  <a href={getStoreUrl()} target="_blank" rel="noopener noreferrer">
                    <span>Try it now</span>
                    <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ── HEADER TITLE ─────────────────────────────── */}
      <section className="w-full bg-[#f9fafc] pt-4 pb-12 sm:pb-16 lg:pb-20">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col lg:flex-row lg:items-end lg:justify-between px-4 sm:px-6 lg:px-12 gap-4">
          <div className="flex flex-col items-start gap-4">
            <span className="inline-flex items-center rounded-full bg-[#c8e8f7] px-5 py-2 text-[11px] font-extrabold uppercase tracking-widest text-[#006699] font-sans">
              Contact
            </span>
            <h1 className="text-[38px] sm:text-[48px] lg:text-[58px] font-bold tracking-tight text-[#0F0F0F] leading-[1.1] font-sans">
              Contact Us
            </h1>
          </div>
          <p className="text-base sm:text-lg text-[#5b5b5b] font-medium lg:text-right leading-relaxed font-sans pb-1 whitespace-nowrap">
            Tell us how we can be of service to you.
          </p>
        </div>
      </section>

      {/* ── FORM & IMAGE SECTION ────────────────────── */}
      <section className="w-full bg-[#f9fafc] pb-16 sm:pb-20 lg:pb-28">
        <div className="mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 w-full max-w-[1200px] px-4 sm:px-6 lg:px-12 items-stretch">
          {/* Left: Contact Form Card */}
          <div className="bg-white rounded-[28px] shadow-xl border border-[#e5e7eb]/40 p-6 sm:p-10 flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-bold text-[#0F0F0F] font-sans">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="Emmanuel Paradigm"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-5 py-4 rounded-[14px] bg-[#f3f3f5] border-0 text-sm text-[#0F0F0F] placeholder-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#0D95FE] transition-all font-sans"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-bold text-[#0F0F0F] font-sans">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="you@gmail.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-5 py-4 rounded-[14px] bg-[#f3f3f5] border-0 text-sm text-[#0F0F0F] placeholder-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#0D95FE] transition-all font-sans"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-sm font-bold text-[#0F0F0F] font-sans">
                  Message/Special Request
                </label>
                <textarea
                  id="message"
                  required
                  rows={6}
                  placeholder="Your Message here"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-5 py-4 rounded-[14px] bg-[#f3f3f5] border-0 text-sm text-[#0F0F0F] placeholder-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#0D95FE] transition-all font-sans resize-none h-[160px]"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={isLoading || isSubmitted}
                  className="inline-flex h-[48px] rounded-full bg-[#0D95FE] px-8 hover:bg-[#0D95FE]/95 transition-all duration-300 font-bold text-white shadow-md text-sm items-center gap-1.5 border-0 tracking-wide disabled:opacity-60">
                  <span>
                    {isLoading
                      ? "Sending..."
                      : isSubmitted
                        ? "Sent!"
                        : "Submit"}
                  </span>
                  <ArrowUpRight className="h-4 w-4 stroke-[2.8]" />
                </Button>
                {isSubmitted && (
                  <p className="text-emerald-600 text-xs font-semibold mt-3 font-sans animate-fade-in">
                    Thank you! Your message has been sent successfully.
                  </p>
                )}
                {error && (
                  <p className="text-red-500 text-xs font-semibold mt-3 font-sans animate-fade-in">
                    {error}
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Right: Phone App Image */}
          <div className="rounded-[28px] overflow-hidden shadow-xl min-h-[300px] lg:min-h-[460px] relative bg-[#c8e8f7]">
            <img
              src="/contact-image.svg"
              alt="Axoora mobile application interface details"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* ── CONTACT CHANNELS CARD ───────────────────── */}
      <section className="w-full bg-[#f9fafc] pb-24 sm:pb-28 lg:pb-36">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-12">
          <div className="bg-white rounded-[28px] shadow-xl border border-[#e5e7eb]/40 p-10 sm:p-12 md:p-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-start">
              {/* Call & WhatsApp */}
              <div className="flex flex-col items-center text-center gap-4">
                <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-[#e8f4ff] text-[#0d95fe]">
                  <Phone className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-bold text-[#0F0F0F] font-sans">
                    Call & WhatsApp
                  </h3>
                  <p className="text-sm font-semibold text-[#5b5b5b] font-sans">
                    +234 813 807 6729
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex flex-col items-center text-center gap-4 border-y border-gray-100 py-8 md:border-y-0 md:py-0 md:border-x md:border-gray-100">
                <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-[#e8f4ff] text-[#0d95fe]">
                  <Clock className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-bold text-[#0F0F0F] font-sans">
                    Working Hours
                  </h3>
                  <p className="text-sm font-semibold text-[#5b5b5b] font-sans">
                    24/7
                  </p>
                </div>
              </div>

              {/* Write to us */}
              <div className="flex flex-col items-center text-center gap-4">
                <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-[#e8f4ff] text-[#0d95fe]">
                  <Mail className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-bold text-[#0F0F0F] font-sans">
                    Write to us
                  </h3>
                  <p className="text-sm font-semibold text-[#0d95fe] hover:underline font-sans">
                    <a href="mailto:support@axoora.ai">support@axoora.ai</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────── */}
      <footer className="relative w-full bg-white">
        <div className="mx-auto flex min-h-[614px] w-full max-w-[1440px] flex-col items-center px-6 pb-[101px] pt-[80px] md:pt-[163px] md:px-[120px]">
          <nav aria-label="Social links" className="w-full">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 md:gap-x-[57.45px] gap-y-4 md:gap-y-6">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("/") ? (
                    <Link
                      to={link.href}
                      className="inline-flex h-auto items-center gap-[17.93px] p-0 text-text-sec transition-colors hover:text-text-primary">
                      <span className="[font-family:'Manrope',Helvetica] text-center text-[22px] font-medium leading-[33px] tracking-[0] whitespace-nowrap">
                        {link.label}
                      </span>
                      <ArrowUpRight className="h-6 w-6 shrink-0 stroke-[2.5]" />
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-auto items-center gap-[17.93px] p-0 text-text-sec transition-colors hover:text-text-primary">
                      <span className="[font-family:'Manrope',Helvetica] text-center text-[22px] font-medium leading-[33px] tracking-[0] whitespace-nowrap">
                        {link.label}
                      </span>
                      <ArrowUpRight className="h-6 w-6 shrink-0 stroke-[2.5]" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-[45px] flex w-full justify-center">
            <button
              type="button"
              onClick={() => {
                navigate("/");
                setTimeout(
                  () => window.scrollTo({ top: 0, behavior: "smooth" }),
                  50,
                );
              }}
              aria-label="Axoora home"
              className="bg-transparent border-0 p-0 cursor-pointer">
              <img
                className="h-[120px] w-auto object-contain md:h-[150px]"
                alt="axoora logo"
                src="/logo-black.svg"
              />
            </button>
          </div>
          <div className="mt-[129px] w-full">
            <div className="h-0.5 w-full bg-text-sec" />
          </div>
          <div className="mt-[45px] flex w-full flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-4">
              <p className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary whitespace-nowrap">
                AXOORA AI 2026
              </p>
              <span
                aria-hidden="true"
                className="h-4 w-4 rounded-lg bg-text-sec"
              />
              <p className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary whitespace-nowrap">
                All rights reserved
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/privacy"
                className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary hover:underline hover:text-text-sec">
                Privacy Policy
              </Link>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#5b5b5b] opacity-40"
              />
              <Link
                to="/terms"
                className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary hover:underline hover:text-text-sec">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
};
