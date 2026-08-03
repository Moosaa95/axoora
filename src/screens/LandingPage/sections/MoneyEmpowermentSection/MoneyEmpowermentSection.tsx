import { ArrowUpRight } from "lucide-react";

import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { getStoreUrl } from "../../../../lib/links";

const steps = [
  {
    number: "1",
    title: "Download the App",
    description: (
      <>
        <span className="font-medium">Tap &quot;</span>
        <span className="font-bold">Try It Now</span>
        <span className="font-medium">
          &quot; and grab the Axoora app from the App Store or Google Play.
        </span>
      </>
    ),
    backgroundClass: "bg-[#f2e7f6]",
    contentWidthClass: "max-w-[248px]",
  },
  {
    number: "2",
    title: "KYC Verification",
    description:
      "Complete your verification and get your account ready in less than a minute.",
    backgroundClass: "bg-[#f2f2f2]",
    contentWidthClass: "max-w-[214px]",
  },
  {
    number: "3",
    title: "Make Transactions",
    description:
      "Send money, buy airtime, or pay bills securely with a quick chat.",
    backgroundClass: "bg-[#f1f3ff]",
    contentWidthClass: "max-w-[228px]",
  },
];

export const MoneyEmpowermentSection = (): JSX.Element => {
  return (
    <section className="relative w-full overflow-hidden bg-[#fcfcfc] py-14 sm:py-16 lg:py-[74px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col px-5 sm:px-6 lg:px-8">
        <div className="relative z-10 grid items-center gap-6 pb-4 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:gap-4 lg:pb-6">
          <div className="relative z-20 flex flex-col items-start gap-2 pt-0 lg:max-w-[420px]">
            <div className="inline-flex items-center rounded-full bg-[#c8e8f7] px-4 py-2">
              <span className="whitespace-nowrap text-center [font-family:'Manrope',Helvetica] text-[11px] font-bold uppercase leading-none tracking-[0.14em] text-black">
                HOW IT WORKS
              </span>
            </div>
            <header className="flex flex-col gap-2">
              <h2 className="max-w-[390px] [font-family:'Manrope',Helvetica] text-[26px] font-bold leading-[1.12] tracking-[-0.04em] text-[#0f0f0f] sm:text-[30px] md:text-[34px] lg:text-[36px] lg:leading-[1.12]">
                Download the App
              </h2>
              <p className="max-w-[360px] [font-family:'Manrope',Helvetica] text-[14px] font-medium leading-[1.65] tracking-[0] text-[#5b5b5b] sm:text-[15px] lg:text-[16px]">
                Send money, pay bills and save. Manage your money with AXOORA
                AI.
              </p>
            </header>
            <Button
              asChild
              className="mt-1 inline-flex h-[34px] items-center justify-center gap-1.5 rounded-full bg-[#0d95fe] px-4 py-2 shadow-[0px_0.99px_1.98px_#0000000d] hover:bg-[#0d95fe]/90 border-0">
              <a href={getStoreUrl()} target="_blank" rel="noopener noreferrer">
                <span className="text-[12px] [font-family:'Manrope',Helvetica] font-bold leading-none tracking-[0] text-[#f2fafe]">
                  Try now
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 stroke-[2.8] text-white"
                  aria-hidden="true"
                />
              </a>
            </Button>
          </div>
          <div className="relative z-10 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] flex items-start justify-center xl:max-w-[460px] -translate-y-2 sm:-translate-y-3 lg:-translate-y-4">
              {/* Screen behind the hand */}
              <button
                type="button"
                aria-label="Play demo video"
                className="absolute z-0 pointer-events-auto transition-transform duration-300 hover:scale-[1.03] active:scale-95 overflow-hidden"
                style={{
                  top: "1.6%",
                  left: "14.8%",
                  width: "38.6%",
                  height: "56.8%",
                  borderRadius: "22px",
                }}>
                <img
                  src="/get-screen.svg"
                  alt="Phone screen"
                  className="w-full h-full object-cover"
                />
              </button>

              {/* Hand on top */}
              <img
                src="/get-hand.svg"
                alt="Hand holding iPhone"
                className="relative z-10 w-full h-auto object-contain object-top pointer-events-none translate-x-1"
              />
            </div>
          </div>
        </div>
        <div className="relative z-30 mt-[-8px] grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-[13px]">
          {steps.map((step) => (
            <Card
              key={step.number}
              className={`rounded-[26px] border-0 shadow-none ${step.backgroundClass}`}>
              <CardContent className="flex min-h-[210px] items-center justify-center px-6 py-7 sm:px-7">
                <div
                  className={`flex w-full flex-col items-center gap-4 text-center ${step.contentWidthClass}`}>
                  <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white shadow-sm">
                    <span className="[font-family:'Manrope',Helvetica] text-[14px] font-bold leading-none tracking-[0] text-[#0f0f0f]">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="self-stretch [font-family:'Manrope',Helvetica] text-[15px] font-bold leading-[1.2] tracking-[0] text-black">
                    {step.title}
                  </h3>
                  <p className="self-stretch [font-family:'Manrope',Helvetica] text-[12px] leading-[1.55] tracking-[0] text-[#5b5b5b]">
                    {typeof step.description === "string" ? (
                      <span className="font-medium">{step.description}</span>
                    ) : (
                      step.description
                    )}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
