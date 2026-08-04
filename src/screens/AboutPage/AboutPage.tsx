import { useState } from 'react';

import {
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react';
import {
  Link,
  useNavigate,
} from 'react-router-dom';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../../components/ui/accordion';
import { Button } from '../../components/ui/button';
import {
  getStoreUrl,
  socialLinks,
} from '../../lib/links';

const navItems = ["How It Works", "About", "FAQ", "Contact Us"];

const missionText = `We are on a mission to build Africa's most trusted and accessible financial super-app — one that works for everyone, everywhere.

We believe that managing money should be effortless, transparent, and empowering — not a privilege for the few. AXOORA AI combines the power of artificial intelligence with simple, conversational design to give everyone access to banking, savings, bill payments, and beyond.

Through AI-driven tools, digital wallets, collaborative savings (Pay Circles), eSIM connectivity, and solar financing, we are helping individuals take control of their finances and access new opportunities — regardless of where they are or what they earn.`;

const whatSetsUsApart = [
  {
    icon: (
      <svg className="w-7 h-7 text-[#0d95fe]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "Conversational AI at its Best",
    description: "Talk to your finances. AXOORA understands natural language — just chat to send money, pay bills, or check your balance anytime.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#0d95fe]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "All-in-One App",
    description: "Transfers, bill payments, savings, eSIM, group contributions, and solar financing — everything you need in one intelligent app.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#0d95fe]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Collaborative Innovation",
    description: "From Pay Circles (digital Ajo) to group savings, we build tools that bring communities together around shared financial goals.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#0d95fe]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    title: "Your Privacy Guaranteed",
    description: "Bank-grade encryption, biometric authentication, and real-time fraud detection keep your money and data safe — always.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#0d95fe]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: "Robust Infrastructure",
    description: "Built on scalable, enterprise-grade infrastructure with near-zero downtime, so your money moves when you need it — not when it's convenient.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#0d95fe]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
    title: "Dedicated to Mobile",
    description: "Designed mobile-first for Africa's smartphone generation — lightweight, fast, and powerful even on low-bandwidth connections.",
  },
];

const faqItems = [
  {
    id: "a-1",
    question: "What is AXOORA AI?",
    answer:
      "AXOORA AI is your intelligent, AI-powered financial assistant that makes money management simple and affordable. You can chat naturally to send instant transfers, pay bills, track expenses, save smarter, access solar financing, get a global eSIM, or join group savings (Pay Circles)—all with transparent, competitive fees.",
  },
  {
    id: "a-2",
    question: "Is AXOORA AI safe and secure?",
    answer:
      "Yes, AXOORA AI is highly secure. We protect your data and funds using bank-grade encryption on every transaction, biometric authentication (Face ID/fingerprint), and real-time AI-powered fraud detection. All banking services are provided in partnership with Rubies Microfinance Bank Limited, a CBN-licensed and NDIC-insured institution.",
  },
  {
    id: "a-3",
    question: "How do I save with AXOORA?",
    answer:
      "Our AI assistant makes saving easy with personalized insights, automations (like round-ups and scheduled transfers), goal suggestions, and lock options (time-based or amount-goal) to help you secure funds for milestones. For groups, you can create or join Pay Circles to save and track contributions transparently with friends, family, or colleagues.",
  },
  {
    id: "a-4",
    question: "Can I pay my bills on AXOORA?",
    answer:
      "Yes! You can pay all your bills instantly via chat commands or the bills menu. We support airtime and data top-ups (MTN, Airtel, Glo, 9mobile), electricity tokens (IKEDC, EKEDC, etc.), cable TV subscriptions (DSTV, GOTV, StarTimes), and other services with full transparency and no hidden fees.",
  },
  {
    id: "a-5",
    question: "What are the transaction limits?",
    answer:
      "Limits are tier-based depending on your KYC level:\n• Tier 1 (Basic): Daily limit of ₦50,000\n• Tier 2 (Standard — BVN and NIN verified): Daily limit of ₦200,000\n• Tier 3 (Full KYC — including address verification): Daily limit of ₦5,000,000\nYou can upgrade your tier in the app by submitting your government-issued ID, BVN, and proof of address. Tier 3 customers may also request a higher single transfer limit by completing an in-app verification process.",
  },
  {
    id: "a-6",
    question: "How do automations work?",
    answer:
      'You can schedule recurring transfers, automated bill payments, or set up round-up savings. Simply choose your frequency, amount, and source account in the app or chat "Set up automation." You\'ll receive pre-execution notifications and can edit or pause any automation at any time.',
  },
  {
    id: "a-7",
    question: "What currencies can I use?",
    answer:
      "AXOORA AI primarily supports Nigerian Naira (₦) for local transfers, bills, and wallets. For international travel, our built-in global eSIM feature allows you to buy high-speed travel data plans for over 190 countries using your Naira balance.",
  },
  {
    id: "a-8",
    question: "Are there any hidden fees?",
    answer:
      "No, we believe in complete transparency. All transaction costs, transfer fees, applicable stamp duty, and bill payment charges are clearly displayed upfront before you confirm any payment, so you always know exactly what will be debited.",
  },
  {
    id: "a-9",
    question: "Can I use AXOORA for business?",
    answer:
      "Yes! You can apply to become an approved AXOORA Merchant directly in the app or by emailing support@axoora.ai. Once verified, you can accept secure payments from customers via @username or QR scan, and access a dedicated admin dashboard to manage sales, payouts, and analytics.",
  },
  {
    id: "a-10",
    question: "How do I get started?",
    answer:
      "Download the AXOORA AI app on iOS or Android, sign up with your phone number or email, and get your dedicated account number instantly. From there, you can start using all standard app features or chatting with the AI. To unlock higher transaction limits, complete identity verification (BVN, NIN, and proof of address) at your convenience.",
  },
];

export const AboutPage = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <main className="w-full bg-white">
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
                    {item === "About" ? (
                      <Link
                        to="/about"
                        className="text-[13.5px] font-semibold tracking-[0.1px] text-white transition-colors hover:text-white/80 font-sans border-b border-white/60 pb-0.5">
                        {item}
                      </Link>
                    ) : item === "Contact Us" ? (
                      <Link
                        to="/contact"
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
                  <a
                    href={getStoreUrl()}
                    target="_blank"
                    rel="noopener noreferrer">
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
                    {item === "About" ? (
                      <Link
                        to="/about"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-[#0D95FE] font-sans text-[17px] font-semibold border-b-2 border-[#0D95FE] pb-1">
                        {item}
                      </Link>
                    ) : item === "Contact Us" ? (
                      <Link
                        to="/contact"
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
                  <a
                    href={getStoreUrl()}
                    target="_blank"
                    rel="noopener noreferrer">
                    <span>Try it now</span>
                    <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ── HERO ─────────────────────────────── */}
      <section className="w-full bg-[#f9fafc] pb-0 pt-12 sm:pt-16 lg:pt-20">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center px-4 sm:px-6 lg:px-12 text-center">
          <span className="inline-flex items-center rounded-full bg-[#c8e8f7] px-5 py-2 text-[11px] font-extrabold uppercase tracking-widest text-[#006699] mb-6 font-sans">
            About Us
          </span>
          <h1 className="text-[36px] sm:text-[48px] lg:text-[58px] font-bold tracking-tight text-[#0F0F0F] leading-[1.1] mb-5 font-sans max-w-3xl">
            About <span className="text-[#0D95FE]">AXOORA AI</span>
          </h1>
          <p className="text-base sm:text-lg text-[#5b5b5b] font-normal max-w-2xl leading-relaxed mb-12 font-sans">
            AXOORA AI is your intelligent, AI-powered financial assistant that
            makes money management simple, transparent, and accessible. We exist
            to connect people to their finances in the most natural and
            effortless way possible.
          </p>
          {/* Hero Image Card */}
          <div className="w-full max-w-[960px] rounded-[28px] overflow-hidden shadow-2xl">
            <img
              src="/Axxora_image.jpg"
              alt="About AXOORA AI"
              className="w-full h-[200px] sm:h-[280px] md:h-[340px] lg:h-[380px] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* ── OUR MISSION ─────────────────────────────── */}
      <section className="w-full bg-[#020F2E] py-16 sm:py-20 lg:py-28 relative overflow-hidden">
        {/* Glow accents */}
        <div className="absolute -top-24 -right-24 h-[300px] w-[300px] rounded-full bg-[#0d95fe] opacity-20 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 h-[280px] w-[280px] rounded-full bg-[#0d95fe] opacity-15 blur-[120px] pointer-events-none" />
        <div className="mx-auto flex w-full max-w-[860px] flex-col items-center px-4 sm:px-6 text-center relative z-10">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-[11px] font-extrabold uppercase tracking-widest text-[#c8e8f7] mb-8 font-sans">
            Our Mission
          </span>
          <h2 className="text-[28px] sm:text-[36px] lg:text-[44px] font-bold tracking-tight text-white leading-[1.2] mb-8 font-sans">
            Empowering Africa's Financial Future
          </h2>
          <div className="space-y-5 text-[#b0c4d8] text-base sm:text-lg leading-relaxed font-sans text-left max-w-[760px]">
            {missionText.split("\n\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT SETS US APART ─────────────────────────────── */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-28">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center px-4 sm:px-6 lg:px-12">
          <span className="inline-flex items-center rounded-full bg-[#f3f3f5] px-5 py-2 text-[11px] font-extrabold uppercase tracking-widest text-[#5b5b5b] mb-6 font-sans">
            What Sets Us Apart
          </span>
          <h2 className="text-[28px] sm:text-[36px] lg:text-[44px] font-bold tracking-tight text-[#0F0F0F] leading-[1.2] mb-4 text-center font-sans max-w-2xl">
            Built different. On purpose.
          </h2>
          <p className="text-base text-[#5b5b5b] font-normal max-w-xl leading-relaxed mb-14 text-center font-sans">
            Six principles that shape everything we build at AXOORA AI.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
            {whatSetsUsApart.map((card, i) => (
              <div
                key={i}
                className="flex flex-col items-start gap-4 rounded-[20px] bg-[#f8f9fd] p-7 hover:shadow-md transition-shadow duration-300">
                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-[#e8f4ff]">
                  {card.icon}
                </div>
                <h3 className="text-[17px] font-bold text-[#0F0F0F] leading-snug font-sans">
                  {card.title}
                </h3>
                <p className="text-sm text-[#5b5b5b] leading-relaxed font-sans font-normal">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR CULTURE ─────────────────────────────── */}
      <section className="w-full bg-[#f8f9fd] py-16 sm:py-20 lg:py-28 overflow-hidden">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col lg:flex-row items-center gap-12 lg:gap-20 px-4 sm:px-6 lg:px-12">
          {/* Left: Text */}
          <div className="flex flex-col items-start gap-6 lg:max-w-[520px]">
            <span className="inline-flex items-center rounded-full bg-[#c8e8f7] px-5 py-2 text-[11px] font-extrabold uppercase tracking-widest text-[#006699] font-sans">
              Our Culture
            </span>
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-bold tracking-tight text-[#0F0F0F] leading-[1.2] font-sans">
              To connect Africa and grow wealth — effortlessly and with purpose.
            </h2>
            <div className="space-y-4 text-base text-[#5b5b5b] leading-relaxed font-sans">
              <p>
                We are a team of builders, thinkers, and believers who
                understand that financial access can change lives. We design
                around the user — creating tools that are intuitive enough for
                first-timers, and powerful enough for businesses and groups.
              </p>
              <p>
                Trust and local trust, dignity drive everything we do. We're
                collaborative, customer-first, and relentless about building
                better. We move fast, learn faster, and grow stronger — and we
                are empowering first-timers, groups, and businesses across the
                continent and beyond.
              </p>
            </div>
          </div>
          {/* Right: Circle image */}
          <div className="relative flex-shrink-0 flex items-center justify-center">
            <div className="absolute h-[340px] w-[340px] sm:h-[400px] sm:w-[400px] rounded-full bg-[#0d95fe] opacity-10 blur-[80px]" />
            <div className="relative h-[300px] w-[300px] sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px] rounded-full overflow-hidden border-[6px] border-white shadow-2xl">
              <img
                src="/Axxora_image.jpg"
                alt="Our Culture"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-[#dff0ff]/90 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="pointer-events-none absolute right-[-34px] top-[-9px] h-[163px] w-[145px] rotate-90 rounded-[11.24px_11.24px_562.07px_11.24px] bg-black" />
        <div className="mx-auto flex w-full max-w-[1000px] flex-col items-center">
          <Button
            type="button"
            variant="secondary"
            className="h-auto rounded-[50px] bg-white px-[31px] py-3.5 hover:bg-white">
            <span className="[font-family:'Satoshi-Bold',Helvetica] text-[13.2px] font-bold leading-[14.4px] tracking-[-0.40px] text-text-primary">
              FAQ
            </span>
          </Button>
          <header className="mt-8 flex flex-col items-center text-center">
            <h2 className="[font-family:'Satoshi-Bold',Helvetica] text-[32px] font-bold leading-[40px] tracking-[-1.2px] text-text-primary sm:text-[40px] sm:leading-[50px]">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 flex flex-wrap items-center justify-center text-center [font-family:'Satoshi-Medium',Helvetica] text-base font-normal leading-6 tracking-[0] text-text-sec">
              <span className="font-medium text-[#5b5b5b]">
                Can't find what you're looking for?{" "}
              </span>
              <button
                type="button"
                className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-[#0f0f0f] ml-1">
                Chat with us
              </button>
              <span className="font-medium text-[#5b5b5b]">.</span>
            </p>
          </header>
          <Accordion
            type="single"
            collapsible
            className="mt-12 flex w-full flex-col gap-6">
            {faqItems.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="overflow-hidden rounded-[26px] border-0 bg-bg px-[22px] sm:px-[34px] [&[data-state=open]]:shadow-none">
                <AccordionTrigger className="min-h-20 py-[25px] text-left hover:no-underline [&>svg]:h-[18px] [&>svg]:w-[18px] [&>svg]:shrink-0 [&>svg]:text-text-primary">
                  <span className="[font-family:'Satoshi-Medium',Helvetica] text-xl font-medium leading-[30px] tracking-[0] text-text-primary">
                    {item.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pt-0 [font-family:'Satoshi-Medium',Helvetica] text-base leading-6 text-text-sec whitespace-pre-line">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── APP DOWNLOAD CTA ─────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-x-171717 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-[5%] top-[72%] h-[217px] w-[217px] -translate-y-1/2 rounded-full bg-[linear-gradient(180deg,rgba(13,149,254,1)_0%,rgba(7,95,190,1)_100%)] opacity-50 blur-[200px]" />
          <div className="absolute right-[6%] top-[16%] h-[217px] w-[217px] -translate-y-1/2 rounded-full bg-[linear-gradient(180deg,rgba(13,149,254,1)_0%,rgba(7,95,190,1)_100%)] opacity-50 blur-[200px]" />
          <img
            className="absolute left-1/2 top-1/2 w-full max-w-[1247px] -translate-x-1/2 -translate-y-[28%] object-cover opacity-90"
            alt="Background pattern"
            src="/ready-bg.svg"
          />
        </div>
        <div className="relative mx-auto flex max-w-[764px] justify-center">
          <div className="flex flex-col items-center gap-[59px] px-0 py-0 text-center w-full">
            <header className="flex w-full flex-col items-center gap-4">
              <h2 className="max-w-[574px] [font-family:'Satoshi-Bold',Helvetica] text-3xl font-bold tracking-[0] text-white sm:text-4xl lg:text-5xl lg:leading-[59.5px]">
                Ready to Manage Your Money Effectively?
              </h2>
              <p className="w-full max-w-72 [font-family:'Inter',Helvetica] text-base font-normal tracking-[0] text-[#ffffffcc]">
                Join thousands of users managing their money smarter and faster.
              </p>
            </header>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-2">
              <a
                href="#"
                className="transition-transform hover:scale-[1.03] active:scale-95">
                <img
                  className="h-[60px] sm:h-[72px] lg:h-[80px] w-auto object-contain"
                  alt="Download on the App Store"
                  src="/appstore.png"
                />
              </a>
              <a
                href="#"
                className="transition-transform hover:scale-[1.03] active:scale-95">
                <img
                  className="h-[60px] sm:h-[72px] lg:h-[80px] w-auto object-contain"
                  alt="Get it on Google Play"
                  src="/playstore.png"
                />
              </a>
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
              <p className="[font-family:'Manrope',Helvetica] whitespace-nowrap text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary">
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
