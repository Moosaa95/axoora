import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu, X, Shield, Lock, FileText, CheckCircle } from "lucide-react";
import { Button } from "../../components/ui/button";

const navItems = ["How It Works", "About", "FAQ", "Contact Us"];

export const PrivacyPolicyPage = (): JSX.Element => {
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
              Privacy Policy
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#5b5b5b] font-medium lg:max-w-[320px] lg:text-right leading-relaxed font-sans pb-1">
            Last Updated: June 3, 2026. Designed for compliant distribution on Apple App Store & Google Play.
          </p>
        </div>
      </section>

      {/* ── PRIVACY CONTENT SECTION ─────────────────── */}
      <section className="w-full bg-[#f9fafc] pb-24 sm:pb-28 lg:pb-36">
        <div className="mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12 w-full max-w-[1200px] px-4 sm:px-6 lg:px-12">
          
          {/* Quick Summary Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-white rounded-[24px] border border-[#e5e7eb]/40 p-6 shadow-md sticky top-6">
              <h3 className="text-base font-bold text-[#0f0f0f] mb-4 font-sans flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#0D95FE]" /> Privacy Highlights
              </h3>
              <ul className="space-y-4 text-xs text-[#5b5b5b] font-sans leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Bank-Grade Security:</strong> 256-bit encryption safeguards your funds and sensitive details.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>No Data Selling:</strong> We never sell your personal information or transaction histories.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Full Control:</strong> Request data deletion or account closure easily inside the app at any time.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>AI Confidentiality:</strong> Natural language chat history is encrypted and anonymized.</span>
                </li>
              </ul>
              <div className="h-px bg-gray-100 my-6" />
              <Link to="/terms" className="text-xs font-bold text-[#0D95FE] hover:underline flex items-center gap-1">
                <FileText className="w-4 h-4" /> View Terms of Service
              </Link>
            </div>
          </div>

          {/* Main Legal Content */}
          <div className="lg:col-span-3 bg-white rounded-[28px] shadow-xl border border-[#e5e7eb]/40 p-8 sm:p-12 font-sans text-sm sm:text-base text-[#4b5563] leading-relaxed space-y-8">
            <div className="border-b border-gray-100 pb-6">
              <p className="text-base text-[#1f2937] font-semibold">
                Welcome to AXOORA AI. We are highly committed to protecting your privacy and security.
              </p>
              <p className="mt-4">
                This Privacy Policy describes how AXOORA AI ("AXOORA", "we", "us", or "our") collects, uses, protects, and shares your personal and financial information when you download, register, or use our mobile applications (available on the Apple App Store and Google Play Store) and our conversational interface platform.
              </p>
            </div>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans flex items-center gap-2">
                1. Information We Collect
              </h2>
              <p>
                To provide our financial and AI services and fulfill regulatory requirements (such as anti-money laundering and know-your-customer regulations), we collect the following types of information:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#4b5563]">
                <li><strong>Personal Identity Data:</strong> Your name, phone number, email address, physical address, date of birth, photo for identity verification (selfie), and government-issued identifier numbers (e.g., Bank Verification Number (BVN) and National Identification Number (NIN)) as required by regulatory authorities.</li>
                <li><strong>Financial and Transactional Data:</strong> Details of transactions you initiate (deposits, transfers, savings, bill payments, Pay Circles), wallet balances, funding sources, and merchant identifiers.</li>
                <li><strong>Device and Usage Information:</strong> Device model, operating system version, unique device identifiers, IP addresses, mobile carrier details, eSIM configuration logs, and telemetry data regarding how you navigate the application.</li>
                <li><strong>Conversational Data:</strong> Text or voice prompts you input into the AXOORA conversational AI assistant. Prompts are used exclusively to process your requested action and are encrypted.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                2. How We Use Your Information
              </h2>
              <p>
                We process your personal and financial information for the following business and legal purposes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Service Provision:</strong> To execute transactions, manage your digital wallet, set up Pay Circles, activate international eSIM data plans, process solar financing payments, and facilitate support.</li>
                <li><strong>Identity Verification & Regulatory KYC:</strong> To verify your identity according to central banking guidelines (e.g., Tier 1, 2, and 3 thresholds) and check against sanction/watchlist databases.</li>
                <li><strong>Fraud Detection and Security:</strong> Real-time analysis of transaction patterns via our AI assistant to detect anomalous behavior, prevent unauthorized login attempts, and safeguard your account assets.</li>
                <li><strong>AI Assistant Optimization:</strong> To refine natural language parsing logic and ensure the safety and accuracy of conversational financial instructions.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                3. Information Sharing and Disclosure
              </h2>
              <p>
                We do not sell, rent, or trade your personal information. We only share information with partners under strict privacy covenants for operational and compliance reasons:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Partner Bank:</strong> Our primary banking services, wallet custody, and clearing transfers are provided in partnership with Rubies Microfinance Bank Limited (a Central Bank of Nigeria licensed microfinance bank, NDIC insured). Relevant details are shared with them to comply with regulatory banking guidelines.</li>
                <li><strong>Verification Services:</strong> Verified third-party providers (e.g., BVN/NIN API check providers) to quickly validate identity cards.</li>
                <li><strong>eSIM & Infrastructure Providers:</strong> Telecommunication partners for the activation and provisioning of travel eSIM plans you purchase directly.</li>
                <li><strong>Legal & Regulatory Authorities:</strong> Law enforcement agencies, regulators, or courts when legally compelled under local or international statutes.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                4. Data Security and Encryption
              </h2>
              <p>
                AXOORA AI employs bank-grade security controls to protect your data. All transactions and communication channels are protected with TLS/SSL encryption. Offline and online database backups are secured with AES-256 encryption. We utilize biometric authenticators (FaceID/TouchID or Android Biometric Prompt) and cryptographic PIN requirements to protect access to the mobile interface.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                5. Data Retention and Deletion Rights
              </h2>
              <p>
                To comply with banking regulations, we retain your basic financial profiles and transaction history for up to five (5) years following account closure. You have the right to request access to your collected personal records, demand updates to inaccurate data, or request account closure and deletion of non-legally mandated information. To exercise these rights, please email us or use the account settings panel inside the AXOORA app.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                6. Contact Our Privacy Officer
              </h2>
              <p>
                If you have questions, concerns, or requests regarding this Privacy Policy or how your personal information is managed, please contact our Data Privacy Officer at:
              </p>
              <p className="font-semibold text-[#0D95FE]">
                Email: support@axoora.ai
                <br />
                Address: Legal Department, AXOORA AI, Nigeria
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
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/privacy"
                className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary hover:underline hover:text-text-sec"
              >
                Privacy Policy
              </Link>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#5b5b5b] opacity-40" />
              <Link
                to="/terms"
                className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary hover:underline hover:text-text-sec"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
};
