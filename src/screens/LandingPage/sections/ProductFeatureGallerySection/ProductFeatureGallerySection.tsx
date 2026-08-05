import { Link } from "react-router-dom";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { ArrowUpRight } from "lucide-react";
import { APP_STORE_URL, PLAY_STORE_URL, getStoreUrl } from "../../../../lib/links";




const featureCards = [
  {
    eyebrow: "AI ASSISTANT",
    title: "Chat with AXOORA AI to send, save and pay bills with ease",
    description:
      "Interact with your money conversationally. Ask Axoora AI to make transfers, track savings, pay bills, or activate eSIMs instantly through chat.",
    background: "bg-[#f2e7f6]",
    accentFrame: "/chat-with-axoora-icon.svg",
    image: "/chat-with-axoora-phone.svg",
    hideHardwareFrame: true,
    reverse: false,
    phoneWrapperClass:
      "relative flex min-h-[320px] items-end justify-center lg:min-h-[420px] pt-8 lg:pt-0 lg:justify-end -mb-8 sm:-mb-10 lg:-mb-[60px]",
    phoneFrameClass:
      "relative flex items-end justify-center lg:justify-end w-full lg:w-auto h-full",
    phoneImageClass:
      "w-[220px] sm:w-[280px] lg:w-[349px] h-auto object-contain object-bottom",
  },
  {
    eyebrow: "BILL PAYMENTS",
    title: "Pay Bills With Ease",
    description:
      "Top up airtime, buy data, pay electricity, cable TV, and other bills. Set up automations to never miss a payment again.",
    background: "bg-[#f4f6fa]",
    accentFrame: "/pay-bills-icon.svg",
    image: "/pay-bills-phone.svg",
    hideHardwareFrame: true,
    reverse: true,
    phoneWrapperClass:
      "relative flex min-h-[320px] items-end justify-center lg:min-h-[420px] -mb-8 sm:-mb-10 lg:-mb-[60px]",
    phoneFrameClass:
      "relative flex items-end justify-center w-full lg:w-auto h-full",
    phoneImageClass:
      "w-[220px] sm:w-[280px] lg:w-[349px] h-auto object-contain object-bottom",
  },
  {
    eyebrow: "SAVINGS",
    title: "Saving Space and Pay Circles",
    description:
      "Create your Saving Space to save individually or with Pay circle for group contributions – secure, simple, and transparent.",
    background: "bg-[#eef1ff]",
    accentFrame: "/savings-icon.svg",
    image: "/savings-phone.svg",
    hideHardwareFrame: true,
    reverse: false,
    phoneWrapperClass:
      "relative flex min-h-[320px] items-end justify-center lg:min-h-[420px] -mb-8 sm:-mb-10 lg:-mb-[60px]",
    phoneFrameClass:
      "relative flex items-end justify-center w-full lg:w-auto h-full",
    phoneImageClass:
      "w-[220px] sm:w-[280px] lg:w-[349px] h-auto object-contain object-bottom",
  },
  {
    eyebrow: "AXOORA eSIM",
    title: "AXOORA eSIM - Instant Data. Global Reach. Zero Stress.",
    description:
      "AXOORA eSIM gives you affordable high-speed data in 100+ countries – no roaming fees, no physical SIM. Activate in seconds right in the AXOORA AI App, top up with your wallet, and stay online for maps, WhatsApp, emails, social media and more.",
    background: "bg-white",
    accentFrame: "/esim-icon.svg",
    image: "/esim-phone.svg",
    hideHardwareFrame: true,
    reverse: true,
    phoneWrapperClass:
      "relative flex min-h-[320px] items-end justify-center lg:min-h-[420px] -mb-8 sm:-mb-10 lg:-mb-[60px]",
    phoneFrameClass:
      "relative flex items-end justify-center w-full lg:w-auto h-full",
    phoneImageClass:
      "w-[220px] sm:w-[280px] lg:w-[349px] h-auto object-contain object-bottom",
    wideText: true,
  },
  {
    eyebrow: "INSIGHTS",
    title: "Keep track of your money",
    description: "Get summary of your finances right on the app",
    background: "bg-white",
    accentFrame: "/insights-icon.svg",
    image: "/insights-phone.svg",
    hideHardwareFrame: true,
    reverse: false,
    phoneWrapperClass:
      "relative flex min-h-[320px] items-end justify-center lg:min-h-[420px] -mb-8 sm:-mb-10 lg:-mb-[60px]",
    phoneFrameClass:
      "relative flex items-end justify-center w-full lg:w-auto h-full",
    phoneImageClass:
      "w-[220px] sm:w-[280px] lg:w-[349px] h-auto object-contain object-bottom",
  },
  {
    eyebrow: "REFERRALS",
    title: "Invite Friends & Earn Rewards For Life",
    description:
      "Share your referral code with friends and family, and earn a bonus every single time they make a transfer — not just once, but for as long as they keep using AXOORA. The more they transact, the more you earn.",
    background: "bg-[#e9f4f9]",
    accentFrame: "/referrals-icon.svg",
    image: "/referrals-phone.svg",
    hideHardwareFrame: true,
    reverse: true,
    phoneWrapperClass:
      "relative flex min-h-[320px] items-end justify-center lg:min-h-[420px] -mb-8 sm:-mb-10 lg:-mb-[60px]",
    phoneFrameClass:
      "relative flex items-end justify-center w-full lg:w-auto h-full",
    phoneImageClass:
      "w-[220px] sm:w-[280px] lg:w-[349px] h-auto object-contain object-bottom",
    eyebrowSemibold: true,
    titleManrope: true,
    bodyNormal: true,
  },
];

export const ProductFeatureGallerySection = (): JSX.Element => {
  return (
    <section id="product-features" className="w-full overflow-hidden rounded-t-[48px] bg-[#f3f3f5] md:rounded-t-[72px] lg:rounded-t-[100px]">
      <header className="relative overflow-hidden bg-[#020f2e]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 py-16 sm:px-6 md:px-8 md:py-20 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-[110px] xl:px-[84px]">
          <div className="relative z-10 flex max-w-[485px] flex-col items-start gap-5">
            <h2 className="mt-[-1.00px] [font-family:'Manrope',Helvetica] text-[30px] font-bold leading-[38px] tracking-[-0.9px] text-white sm:text-[36px] sm:leading-[44px] lg:text-[40px] lg:leading-[50px] lg:tracking-[-1.20px]">
              Do More With Your Money
            </h2>
            <p className="flex items-center [font-family:'Manrope',Helvetica] text-base font-medium leading-[24px] tracking-[0] text-[#e7e7e7] sm:text-lg sm:leading-[27px]">
              From quick transfers to bill payments and smart insights, AXOORA
              AI helps you stay in control of your money.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center justify-start gap-3 sm:gap-4 lg:justify-end">
            {APP_STORE_URL.startsWith("/") ? (
              <Link
                to={APP_STORE_URL}
                className="transition-transform hover:scale-[1.03] active:scale-95"
              >
                <img
                  className="h-[56px] w-auto object-contain sm:h-[68px] lg:h-[76px]"
                  alt="Download on the App Store"
                  src="/appstore.png"
                />
              </Link>
            ) : (
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-[1.03] active:scale-95"
              >
                <img
                  className="h-[56px] w-auto object-contain sm:h-[68px] lg:h-[76px]"
                  alt="Download on the App Store"
                  src="/appstore.png"
                />
              </a>
            )}
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-[1.03] active:scale-95"
            >
              <img
                className="h-[56px] w-auto object-contain sm:h-[68px] lg:h-[76px]"
                alt="Get it on Google Play"
                src="/playstore.png"
              />
            </a>
          </div>
        </div>
        <div className="pointer-events-none absolute right-[8%] top-[-194px] h-[485px] w-[485px] rounded-full bg-[#0d95fe] opacity-30 blur-[125px]" />
      </header>
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-3 py-6 sm:gap-8 sm:px-6 md:gap-10 md:px-8 md:py-10 lg:gap-[100px] lg:px-12 lg:py-[100px] xl:px-[119px]">
        {featureCards.map((card, index) => (
          <Card
            key={`${card.eyebrow}-${index}`}
            className={`${card.background} border-0 shadow-none rounded-[20px]`}
          >
            <CardContent className="p-0">
              <article
                className={`relative overflow-hidden rounded-[20px] px-4 py-6 sm:px-8 md:px-10 md:py-10 lg:min-h-[639px] lg:px-[81px] lg:py-[60px]`}
              >
                <img
                  className={`absolute top-0 hidden h-[110px] w-36 lg:block ${
                    card.reverse ? "right-[83px]" : "left-[83px]"
                  }`}
                  alt="Frame"
                  src={card.accentFrame}
                />
                <div
                  className={`grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,608px)] lg:gap-10 ${
                    card.reverse
                      ? "lg:grid-cols-[minmax(320px,608px)_minmax(0,1fr)]"
                      : ""
                  }`}
                >
                  <div
                    className={`flex flex-col items-center lg:items-start text-center lg:text-left gap-10 ${
                      card.reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex flex-col items-center lg:items-start gap-[18px] sm:max-w-[464px] lg:max-w-[381px]">
                      <p
                        className={`mt-[-1.00px] w-fit whitespace-nowrap [font-family:'Manrope',Helvetica] text-sm leading-[14.4px] text-center ${
                          card.eyebrowSemibold
                            ? "font-semibold tracking-[0.14px] text-[#5b5b5b]"
                            : card.eyebrow === "AXOORA  eSIM"
                              ? "font-bold tracking-[-0.42px] text-[#5b5b5b]"
                              : "font-bold tracking-[-0.42px] text-text-primary"
                        }`}
                      >
                        {card.eyebrow}
                      </p>
                      <div className="flex flex-col items-center lg:items-start gap-[18px] self-stretch">
                        <h3
                          className={`mt-[-1.00px] self-stretch ${
                            card.titleManrope
                              ? "[font-family:'Manrope',Helvetica] font-bold text-[#0f0f0f]"
                              : "[font-family:'Satoshi-Bold',Helvetica] font-bold text-text-primary"
                          } text-[24px] leading-[32px] tracking-[-0.9px] sm:text-[36px] sm:leading-[44px] lg:text-[40px] lg:leading-[50px] lg:tracking-[-1.20px] ${
                            card.wideText ? "max-w-[464px]" : ""
                          }`}
                        >
                          {card.title}
                        </h3>
                        <p
                          className={`flex items-center self-stretch text-center lg:text-left [font-family:'Manrope',Helvetica] text-base leading-6 tracking-[0] text-[#5b5b5b] ${
                            card.bodyNormal ? "font-normal" : "font-medium"
                          } ${card.wideText ? "max-w-[464px]" : ""}`}
                        >
                          {card.description}
                        </p>
                      </div>
                    </div>
                    <Button
                      asChild
                      className="h-[44px] sm:h-[48px] rounded-[100px] bg-[#0d95fe] px-6 py-[13.89px] shadow-[0px_0.99px_1.98px_#0000000d] hover:bg-[#0d95fe]/90 border-0 flex items-center justify-center gap-[7.94px]"
                    >
                      <a
                        href={getStoreUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="flex items-center [font-family:'Manrope',Helvetica] text-[15px] font-bold leading-[23.8px] tracking-[0] text-[#f2fafe]">
                          Try it now
                        </span>
                        <ArrowUpRight className="h-4.5 w-4.5 stroke-[2.8] text-white" />
                      </a>
                    </Button>
                  </div>

                  <div
                    className={`${card.phoneWrapperClass} ${
                      card.reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className={card.phoneFrameClass}>
                      {!card.hideHardwareFrame && (
                        <img
                          className="absolute inset-0 h-full w-full object-cover"
                          alt="Element rectangle"
                          src="/472-rectangle-6.png"
                        />
                      )}
                      <img
                        className={card.phoneImageClass}
                        alt="Image"
                        src={card.image}
                      />
                      {(card as any).overlay}
                    </div>
                  </div>
                </div>
              </article>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
