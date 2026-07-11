import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu, X, Shield, Lock, FileText, CheckCircle } from "lucide-react";
import { Button } from "../../components/ui/button";

const navItems = ["How It Works", "About", "FAQ", "Contact Us"];

export const TermsPage = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <main className="w-full bg-[#f9fafc] min-h-screen">
      {/* ── NAVBAR ─────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-[#f9fafc] py-6 sm:py-8 lg:py-10">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{ backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px)`, backgroundSize: "48px 100%" }}
        />
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col px-4 sm:px-6 lg:px-12">
          <header className="w-full">
            <nav className="flex h-[68px] w-full items-center justify-between gap-6 rounded-full bg-[#020F2E] pl-8 pr-3 shadow-xl max-w-[1200px] mx-auto border border-white/5">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => { navigate("/"); setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50); }}
                  aria-label="Axoora home"
                  className="bg-transparent border-0 p-0 cursor-pointer"
                >
                  <img className="h-[30px] w-auto shrink-0 select-none" alt="axoora logo" src="/logo-white.svg" />
                </button>
              </div>
              <ul className="hidden flex-1 items-center justify-center gap-8 lg:gap-10 lg:flex">
                {navItems.map((item) => (
                  <li key={item}>
                    <Link
                      to={item === "About" ? "/about" : item === "Contact Us" ? "/contact" : item === "How It Works" ? "/#how-it-works" : `/#${item.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-[13.5px] font-normal tracking-[0.1px] text-gray-300 transition-colors hover:text-white font-sans"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 lg:gap-3">
                <Button
                  type="button"
                  className="flex h-[36px] lg:h-[44px] shrink-0 rounded-full bg-[#0D95FE] px-4 lg:px-6 hover:bg-[#0D95FE]/95 transition-all duration-300 font-bold text-white shadow-md text-[12px] lg:text-[13px] items-center gap-1.5 border-0 tracking-wide"
                >
                  <span>Try it now</span>
                  <ArrowUpRight className="h-4 w-4 lg:h-4.5 lg:w-4.5 stroke-[2.8]" />
                </Button>
                <button
                  type="button"
                  className="flex lg:hidden items-center justify-center p-1.5 text-white hover:bg-white/10 rounded-full transition-colors"
                  onClick={() => setIsMobileMenuOpen(true)}
                >
                  <Menu className="w-6 h-6" />
                </button>
              </div>
            </nav>
          </header>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[100] flex justify-end lg:hidden">
            <div className="absolute inset-0 bg-black/50 transition-opacity" onClick={() => setIsMobileMenuOpen(false)} />
            <div className="relative w-[75%] max-w-sm bg-white h-full flex flex-col pt-8 px-8 pb-12 shadow-2xl animate-in slide-in-from-right duration-300 border-l-4 border-[#0D95FE]">
              <div className="flex justify-end mb-12">
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 border border-gray-800 rounded-full text-gray-800 hover:bg-gray-100 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ul className="flex flex-col gap-10 flex-1 mt-4">
                {navItems.map((item) => (
                  <li key={item}>
                    <Link
                      to={item === "About" ? "/about" : item === "Contact Us" ? "/contact" : `/#${item.toLowerCase().replace(/\s+/g, "-")}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-gray-800 font-sans text-[17px] font-normal"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <Button type="button" className="w-auto inline-flex h-[42px] rounded-full bg-[#0D95FE] px-7 hover:bg-[#0D95FE]/95 font-medium text-white shadow-md text-[13px] items-center justify-center gap-1.5 border-0">
                  <span>Try it now</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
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
              Legal
            </span>
            <h1 className="text-[38px] sm:text-[48px] lg:text-[58px] font-bold tracking-tight text-[#0F0F0F] leading-[1.1] font-sans">
              Terms of Service
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#5b5b5b] font-medium lg:max-w-[320px] lg:text-right leading-relaxed font-sans pb-1">
            Last Updated: June 3, 2026. Governing rules for using the AXOORA AI Application and conversational platform.
          </p>
        </div>
      </section>

      {/* ── TERMS CONTENT SECTION ─────────────────── */}
      <section className="w-full bg-[#f9fafc] pb-24 sm:pb-28 lg:pb-36">
        <div className="mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12 w-full max-w-[1200px] px-4 sm:px-6 lg:px-12">
          
          {/* Quick Summary Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-white rounded-[24px] border border-[#e5e7eb]/40 p-6 shadow-md sticky top-6">
              <h3 className="text-base font-bold text-[#0f0f0f] mb-4 font-sans flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#0D95FE]" /> Key Terms Summary
              </h3>
              <ul className="space-y-4 text-xs text-[#5b5b5b] font-sans leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Eligibility:</strong> Users must be at least 18 years old and submit valid KYC information.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Limits:</strong> Daily wallet limits apply depending on verification tiers (Tiers 0 - 3).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Partnership:</strong> Banking, custodian, and card operations are run by CBN-licensed Rubies MFB.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Fees:</strong> All fees are transparently quoted before executing any instructions.</span>
                </li>
              </ul>
              <div className="h-px bg-gray-100 my-6" />
              <Link to="/privacy" className="text-xs font-bold text-[#0D95FE] hover:underline flex items-center gap-1">
                <Shield className="w-4 h-4" /> View Privacy Policy
              </Link>
            </div>
          </div>

          {/* Main Legal Content */}
          <div className="lg:col-span-3 bg-white rounded-[28px] shadow-xl border border-[#e5e7eb]/40 p-8 sm:p-12 font-sans text-sm sm:text-base text-[#4b5563] leading-relaxed space-y-8">
            <div className="border-b border-gray-100 pb-6">
              <p className="text-base text-[#1f2937] font-semibold">
                Please read these Terms of Service carefully before utilizing our services.
              </p>
              <p className="mt-4">
                These Terms of Service ("Terms") constitute a legally binding agreement between you and AXOORA AI ("AXOORA", "we", "us", or "our") governing your access to and use of our mobile application, conversational artificial intelligence interfaces, and associated digital financial utilities (collectively, the "Services").
              </p>
            </div>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans flex items-center gap-2">
                1. Acceptance of Terms
              </h2>
              <p>
                By creating an account, downloading our app, or using any part of the Services, you confirm that you have read, understood, and agreed to be bound by these Terms, as well as our Privacy Policy. If you do not agree, you must immediately cease using all our applications and interfaces.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                2. Banking and Financial Partner Disclosure
              </h2>
              <p>
                AXOORA AI is a technology platform and not a licensed bank. Our digital wallet, clearing services, card issuance, and fund custody operations are provided in partnership with **Rubies Microfinance Bank Limited** (a Central Bank of Nigeria licensed microfinance bank, NDIC insured).
              </p>
              <p>
                By creating a wallet account inside our application, you also agree to the account opening terms, clearing procedures, and legal guidelines mandated by Rubies Microfinance Bank.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                3. User Verification (KYC) and Limits
              </h2>
              <p>
                To maintain regulatory compliance and reduce fraudulent activities, account limits are strictly applied according to Central Bank verification tiers:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#4b5563]">
                <li><strong>Tier 0:</strong> Unverified accounts are limited to a daily transfer and deposit threshold of ₦10,000.</li>
                <li><strong>Tier 1:</strong> Accounts verified via BVN lookup receive a daily limit of ₦100,000.</li>
                <li><strong>Tier 2:</strong> Accounts verified via BVN and National Identity Number (NIN) are limited to ₦1,000,000 daily.</li>
                <li><strong>Tier 3:</strong> Accounts verified via physical address verification and ID upload are eligible for custom unlimited thresholds.</li>
              </ul>
              <p>
                You authorize us to verify your identification details directly or through licensed verification partners. Providing false verification details will lead to immediate account suspension.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                4. Usage of the Conversational AI Interface
              </h2>
              <p>
                AXOORA AI provides a natural language assistant allowing users to instruct financial actions (e.g. transfers, bill payments, querying balances) via chat.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>User Responsibility:</strong> You are fully responsible for confirming the recipient details, amounts, and descriptions suggested by the AI assistant before giving your final authorization (biometric or PIN).</li>
                <li><strong>Transaction Finality:</strong> Once you authenticate a transaction using your PIN or biometrics, it is final, irreversible, and cannot be recalled.</li>
                <li><strong>AI Recommendations:</strong> Insights and automated budget suggestions generated by AXOORA AI are for informational support only and do not constitute professional investment or financial advisory.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                5. Pay Circles & Group Savings (Ajo/Esusu)
              </h2>
              <p>
                AXOORA AI allows users to set up shared wallets or circular contributions called "Pay Circles". You agree that AXOORA AI is simply the technology facilitator of these collections and holds no responsibility for participant defaults, disagreements, or compliance issues between members of a circle.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                6. Global eSIMs & Solar Financing
              </h2>
              <p>
                When you purchase international eSIM data plans or opt into solar installment financing via our app:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>eSIM plans are provided by third-party global carrier networks. We are not liable for regional network speed fluctuations or hardware incompatibilities of your phone.</li>
                <li>Solar financing contracts are subject to separate credit approval, collateral/asset lock terms, and repayment timelines that will be explicitly displayed during the opt-in flow.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                7. Prohibited Uses & Account Termination
              </h2>
              <p>
                You may not use AXOORA AI for illegal money laundering, buying prohibited goods, executing deceptive/fraudulent schemes, or attempting to reverse-engineer our proprietary conversational AI model. We reserve the right to suspend or block any account immediately upon suspected violation of local CBN guidelines or security breaches.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                8. Limitation of Liability
              </h2>
              <p>
                To the maximum extent permitted by law, AXOORA AI and its banking partners shall not be liable for any indirect, incidental, special, exemplary, or consequential damages arising from service downtime, network failures of carriers, unauthorized usage of your PIN/device, or inaccuracies in conversational parses.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                9. Governing Law
              </h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any disputes arising from these Terms or the use of our Services shall be subject to the exclusive jurisdiction of the competent courts in Nigeria.
              </p>
            </section>
          </div>

        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────── */}
      <footer className="relative w-full bg-white">
        <div className="mx-auto flex min-h-[614px] w-full max-w-[1440px] flex-col items-center px-6 pb-[101px] pt-[163px] md:px-[120px]">
          <nav aria-label="Social links" className="w-full">
            <ul className="flex flex-wrap items-center justify-center gap-x-[57.45px] gap-y-6">
              {["WhatsApp", "Instagram", "X (Twitter)", "Facebook"].map((label) => (
                <li key={label}>
                  <Button variant="ghost" className="h-auto p-0 text-text-sec hover:bg-transparent hover:text-text-primary">
                    <span className="inline-flex items-center gap-[17.93px]">
                      <span className="[font-family:'Manrope',Helvetica] text-center text-[22px] font-medium leading-[33px] tracking-[0] whitespace-nowrap">{label}</span>
                      <ArrowUpRight className="h-6 w-6 shrink-0 stroke-[2.5]" />
                    </span>
                  </Button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-[45px] flex w-full justify-center">
            <button
              type="button"
              onClick={() => { navigate("/"); setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50); }}
              aria-label="Axoora home"
              className="bg-transparent border-0 p-0 cursor-pointer"
            >
              <img className="h-[120px] w-auto object-contain md:h-[150px]" alt="axoora logo" src="/logo-black.svg" />
            </button>
          </div>
          <div className="mt-[129px] w-full">
            <div className="h-0.5 w-full bg-[#e5e5e5]" />
          </div>
          <div className="mt-[45px] flex w-full flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-4">
              <p className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary whitespace-nowrap">AXOORA FINANCIAL TECHNOLOGIES LIMITED</p>
              <span aria-hidden="true" className="h-4 w-4 rounded-lg bg-[#5b5b5b]" />
              <p className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary whitespace-nowrap">All right reserved</p>
            </div>
            <Link to="/privacy" className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary hover:underline">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
};
