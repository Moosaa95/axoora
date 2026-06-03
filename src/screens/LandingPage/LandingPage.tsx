import { Card, CardContent } from "../../components/ui/card";
import { AppDownloadCTASection } from "./sections/AppDownloadCTASection";
import { BrandSignatureSection } from "./sections/BrandSignatureSection";
import { FAQSection } from "./sections/FAQSection/FAQSection";
import { HeroFinancialAssistantSection } from "./sections/HeroFinancialAssistantSection";
import { MoneyEmpowermentSection } from "./sections/MoneyEmpowermentSection";
import { MoneyManagementCTASection } from "./sections/MoneyManagementCTASection";
import { ProductFeatureGallerySection } from "./sections/ProductFeatureGallerySection/ProductFeatureGallerySection";
import { TrustValidationSection } from "./sections/TrustValidationSection";

const featureHighlights = [
  {
    title: "Instant Money Transfers",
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
    title: "AI Assitant",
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
    icon: (
      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20h16" />
        <path d="M6 20v-4M10 20v-8M14 20v-12M18 20v-15" />
        <path d="M6 14l4-4 4 2 4-8" />
      </svg>
    ),
  },
];

import { OnboardingStepsSection } from "./sections/OnboardingStepsSection";

export const LandingPage = (): JSX.Element => {
  return (
    <main className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col overflow-hidden bg-white">
        <section aria-label="Hero financial assistant section">
          <HeroFinancialAssistantSection />
        </section>
        
        {/* Glow Blue Features Ribbon */}
        <section
          aria-label="Feature highlights"
          className="w-full bg-gradient-to-r from-[#006bf3] via-[#008cff] to-[#006bf3] py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
        >
          <div className="mx-auto max-w-[1240px] px-4">
            <Card className="border-0 bg-transparent shadow-none">
              <CardContent className="p-0">
                <ul className="grid grid-cols-2 md:flex md:flex-row md:flex-wrap items-center justify-center gap-x-4 md:gap-x-12 lg:gap-x-16 gap-y-4">
                  {featureHighlights.map((item) => (
                    <li
                      key={item.title}
                      className="flex items-center gap-3 transition-transform duration-300 hover:scale-[1.02]"
                    >
                      {/* Glassmorphic Rounded Square Icon Box */}
                      <div className="flex items-center justify-center h-[44px] w-[44px] rounded-xl bg-white/15 border border-white/20 shadow-md backdrop-blur-md shrink-0">
                        {item.icon}
                      </div>
                      <span className="text-sm font-semibold tracking-wide text-white whitespace-nowrap font-sans">
                        {item.title}
                      </span>
                    </li>
                  ))}
                </ul>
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
        <section aria-label="Trust validation section">
          <TrustValidationSection />
        </section>
        <section aria-label="Frequently asked questions section">
          <FAQSection />
        </section>
        <section aria-label="Money management call to action section">
          <MoneyManagementCTASection />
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
