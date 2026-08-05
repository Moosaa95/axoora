import { Card, CardContent } from "../../components/ui/card";
import { AppDownloadCTASection } from "./sections/AppDownloadCTASection";
import { AxooraBusinessSection } from "./sections/AxooraBusinessSection/AxooraBusinessSection";
import { BrandSignatureSection } from "./sections/BrandSignatureSection";
import { FAQSection } from "./sections/FAQSection/FAQSection";
import { HeroFinancialAssistantSection } from "./sections/HeroFinancialAssistantSection";
import { MoneyEmpowermentSection } from "./sections/MoneyEmpowermentSection";
import { MoneyManagementCTASection } from "./sections/MoneyManagementCTASection";
import { ProductFeatureGallerySection } from "./sections/ProductFeatureGallerySection/ProductFeatureGallerySection";
import { TrustValidationSection } from "./sections/TrustValidationSection";
import { InteractivePlayground } from "./sections/InteractivePlayground";


const featureHighlights = [
  {
    title: "Instant Money Transfers",
    link: "#product-features",
    icon: (
      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
    ),
  },
  {
    title: "Bill Payment",
    link: "#product-features",
    icon: (
      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
        <path d="M6 15h2" />
        <path d="M16 15l1.5 1.5 3-3" />
      </svg>
    ),
  },
  {
    title: "AI Assistant",
    link: "#product-features",
    icon: (
      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <path d="M12 12l4 4M15 17.5l2-2.5 1 3-3-.5" />
      </svg>
    ),
  },
  {
    title: "Analytics",
    link: "#product-features",
    icon: (
      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20h16" />
        <path d="M6 20v-4M10 20v-8M14 20v-12M18 20v-15" />
        <path d="M6 14l4-4 4 2 4-8" />
      </svg>
    ),
  },
  {
    title: "Pay Circle",
    link: "#interactive-playground",
    icon: (
      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Saving Space",
    link: "#interactive-playground",
    icon: (
      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M12 2a5 5 0 0 1 5 5v4H7V7a5 5 0 0 1 5-5z" />
        <circle cx="12" cy="16" r="1.5" />
      </svg>
    ),
  },
  {
    title: "eSIM Connectivity",
    link: "#interactive-playground",
    icon: (
      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </svg>
    ),
  },
];

import { OnboardingStepsSection } from "./sections/OnboardingStepsSection";
import { Seo } from "../../components/Seo";

export const LandingPage = (): JSX.Element => {
  return (
    <main className="w-full bg-white">
      <Seo
        title="Axoora — AI-powered Financial Assistant | Send money, pay bills & save"
        description="Send money, pay bills and save. Manage your money with AXOORA AI — an intelligent financial assistant for seamless transfers, bill payments, savings, and eSIM connectivity."
        path="/"
      />
      <div className="flex w-full flex-col overflow-hidden bg-white">
        <section aria-label="Hero financial assistant section">
          <HeroFinancialAssistantSection />
        </section>
        
        {/* Glow Blue Features Ribbon */}
        <section
          aria-label="Feature highlights"
          className="w-full bg-gradient-to-r from-[#006bf3] via-[#008cff] to-[#006bf3] py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] overflow-hidden"
        >
          <style>{`
            @keyframes marquee-ribbon {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee-ribbon {
              display: flex;
              width: max-content;
              animation: marquee-ribbon 35s linear infinite;
            }
            .animate-marquee-ribbon:hover {
              animation-play-state: paused;
            }
          `}</style>
          <div className="w-full">
            <Card className="border-0 bg-transparent shadow-none">
              <CardContent className="p-0">
                <div className="animate-marquee-ribbon flex items-center">
                  
                  {/* Track 1 */}
                  <ul className="flex items-center gap-x-12 px-6">
                    {featureHighlights.map((item, idx) => (
                      <li
                        key={`h1-${idx}`}
                        className="flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.05] shrink-0"
                      >
                        <a 
                          href={item.link}
                          className="flex items-center gap-2 hover:opacity-90 cursor-pointer"
                        >
                          <div className="flex items-center justify-center h-[40px] w-[40px] md:h-[44px] md:w-[44px] rounded-xl bg-white/15 border border-white/20 shadow-md backdrop-blur-md shrink-0">
                            {item.icon}
                          </div>
                          <span className="text-xs md:text-sm font-semibold tracking-wide text-white font-sans whitespace-nowrap">
                            {item.title}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>

                  {/* Track 2 (Clone for looping) */}
                  <ul className="flex items-center gap-x-12 px-6" aria-hidden="true">
                    {featureHighlights.map((item, idx) => (
                      <li
                        key={`h2-${idx}`}
                        className="flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.05] shrink-0"
                      >
                        <a 
                          href={item.link}
                          className="flex items-center gap-2 hover:opacity-90 cursor-pointer"
                        >
                          <div className="flex items-center justify-center h-[40px] w-[40px] md:h-[44px] md:w-[44px] rounded-xl bg-white/15 border border-white/20 shadow-md backdrop-blur-md shrink-0">
                            {item.icon}
                          </div>
                          <span className="text-xs md:text-sm font-semibold tracking-wide text-white font-sans whitespace-nowrap">
                            {item.title}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>

                </div>
              </CardContent>
            </Card>
          </div>
        </section>
        <section aria-label="Onboarding steps section">
          <OnboardingStepsSection />
        </section>
        <section aria-label="Product feature gallery section">
          <ProductFeatureGallerySection />
        </section>
        <section aria-label="Interactive financial playground">
          <InteractivePlayground />
        </section>
        <section aria-label="Trust validation section">
          <TrustValidationSection />
        </section>
        <section aria-label="Frequently asked questions section">
          <FAQSection />
        </section>
        <section aria-label="Money management call to action section">
          <MoneyManagementCTASection />
        </section>
        <section aria-label="AXOORA Business coming soon section">
          <AxooraBusinessSection />
        </section>
        <section aria-label="App download call to action section">
          <AppDownloadCTASection />
        </section>
        <section aria-label="Brand signature section">
          <BrandSignatureSection />
        </section>
      </div>
    </main>
  );
};
