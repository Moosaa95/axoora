import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../../components/ui/button";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { getStoreUrl } from "../../../../lib/links";

const navItems = ["How It Works", "About", "FAQ", "Contact Us"];

const getNavHref = (item: string): string => {
  if (item === "About") return "/about";
  if (item === "Contact Us") return "/contact";
  if (item === "How It Works") return "#how-it-works";
  return `#${item.toLowerCase().replace(/\s+/g, "-")}`;
};

export const HeroFinancialAssistantSection = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  return (
    <section className="relative w-full overflow-hidden bg-[#f9fafc] py-6 sm:py-8 lg:py-10">
      {/* Light vertical grid line background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px)`,
          backgroundSize: "48px 100%",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col px-4 sm:px-6 lg:px-12">
        {/* Top Navbar Capsule */}
        <header className="w-full mb-12 sm:mb-16 lg:mb-20">
          <nav className="mx-auto flex h-[68px] w-full max-w-[1200px] items-center justify-between gap-2 rounded-full border border-white/5 bg-[#020F2E] pl-5 pr-3 shadow-xl sm:gap-6 sm:pl-8">
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Scroll to top"
                className="bg-transparent border-0 p-0 cursor-pointer"
              >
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
                      className="text-[13.5px] font-normal tracking-[0.1px] text-gray-300 transition-colors hover:text-white font-sans"
                    >
                      {item}
                    </Link>
                  ) : item === "Contact Us" ? (
                    <Link
                      to="/contact"
                      className="text-[13.5px] font-normal tracking-[0.1px] text-gray-300 transition-colors hover:text-white font-sans"
                    >
                      {item}
                    </Link>
                  ) : (
                    <a
                      href={getNavHref(item)}
                      className="text-[13.5px] font-normal tracking-[0.1px] text-gray-300 transition-colors hover:text-white font-sans"
                    >
                      {item}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 lg:gap-3">
              <Button
                asChild
                className="flex h-[36px] lg:h-[44px] shrink-0 rounded-full bg-[#0D95FE] px-4 lg:px-6 hover:bg-[#0D95FE]/95 transition-all duration-300 font-bold text-white shadow-md text-[12px] lg:text-[13px] items-center gap-1.5 border-0 tracking-wide"
              >
                <a href={getStoreUrl()} target="_blank" rel="noopener noreferrer">
                  <span>Try it now</span>
                  <ArrowUpRight className="h-4 w-4 lg:h-4.5 lg:w-4.5 stroke-[2.8]" />
                </a>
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

        {/* Hero Copy / Typography */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto px-4">
          <h1 className="text-[40px] sm:text-[60px] md:text-[72px] font-bold tracking-tight text-[#0F0F0F] leading-[1.1] mb-6 font-sans">
            Your AI Powered{" "}
            <span className="relative inline-block mt-1 sm:mt-0">
              <span className="relative z-10">Financial</span>
              <svg 
                className="absolute -bottom-1.5 sm:-bottom-2.5 left-0 w-full h-[10px] sm:h-[12px] text-[#0D95FE] z-0" 
                viewBox="0 0 200 12" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg" 
                preserveAspectRatio="none"
              >
                <path 
                  d="M2 3C60 9.5 140 9.5 198 3" 
                  stroke="currentColor" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                />
              </svg>
            </span>
            {" "}Assistant
          </h1>

          <p className="text-base sm:text-lg text-gray-500 font-normal max-w-xl leading-relaxed mb-12">
            Send money, pay bills, and manage your <br className="hidden sm:inline" /> finances with ease.
          </p>
        </div>

        {/* Visual Mockup Area with SVG overlays */}
        <div className="relative mx-auto mt-6 w-full max-w-[886px] aspect-[886/489] max-sm:aspect-[886/550] select-none">
          {/* Phone Mockup SVG */}
          <img
            src="/hero-phone-mockup.svg"
            alt="Phone Mockup"
            className="absolute left-1/2 bottom-0 w-[43.23%] max-w-full -translate-x-1/2 z-10 pointer-events-none"
          />
          {/* Stats SVG */}
          <img
            src="/hero-phone-stats.svg"
            alt="Financial Stats"
            className="absolute left-0 bottom-0 w-full h-auto z-20 pointer-events-none"
          />
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end lg:hidden">
          {/* Dark Overlay backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Slide-out Menu Panel */}
          <div className="relative w-[75%] max-w-sm bg-white h-full flex flex-col pt-8 px-8 pb-12 shadow-2xl animate-in slide-in-from-right duration-300 border-l-4 border-[#0D95FE]">
            {/* Close button */}
            <div className="flex justify-end mb-12">
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 border border-gray-800 rounded-full text-gray-800 hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Links */}
            <ul className="flex flex-col gap-10 flex-1 mt-4">
              {navItems.map((item) => (
                <li key={item}>
                  {item === "About" ? (
                    <Link
                      to="/about"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-gray-800 font-sans text-[17px] font-normal"
                    >
                      {item}
                    </Link>
                  ) : item === "Contact Us" ? (
                    <Link
                      to="/contact"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-gray-800 font-sans text-[17px] font-normal"
                    >
                      {item}
                    </Link>
                  ) : (
                    <a
                      href={getNavHref(item)}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-gray-800 font-sans text-[17px] font-normal"
                    >
                      <span className={item === "How It Works" ? "border-b-2 border-[#0D95FE] pb-[6px]" : ""}>
                        {item}
                      </span>
                    </a>
                  )}
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="mt-auto">
              <Button
                asChild
                className="w-auto inline-flex h-[42px] rounded-full bg-[#0D95FE] px-7 hover:bg-[#0D95FE]/95 transition-all duration-300 font-medium text-white shadow-md text-[13px] items-center justify-center gap-1.5 border-0 tracking-wide"
              >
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
  );
};
