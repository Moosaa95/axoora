import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { ArrowUpRight } from "lucide-react";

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
      "Complete your verification and get you account ready in less than a minute.",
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
    <section className="relative w-full bg-[#fcfcfc] py-16 md:py-20 lg:py-[92px] overflow-hidden">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col px-6 sm:px-8 md:px-10 lg:px-[119px]">
        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[minmax(0,487px)_minmax(320px,1fr)] lg:gap-8">
          <div className="flex flex-col items-start gap-4 relative z-20">
            <div className="inline-flex items-center gap-2.5 rounded-[50px] bg-[#c8e8f7] px-[31px] py-3.5">
              <span className="mt-[-1.00px] w-fit whitespace-nowrap text-center [font-family:'Manrope',Helvetica] text-sm font-bold leading-[14.4px] tracking-[-0.42px] text-black">
                HOW IT WORKS
              </span>
            </div>
            <header className="flex flex-col gap-4">
              <h2 className="max-w-[378px] [font-family:'Manrope',Helvetica] text-[32px] font-bold leading-[40px] tracking-[-1.20px] text-[#0f0f0f] sm:text-[36px] sm:leading-[44px] lg:text-[40px] lg:leading-[50px]">
                Get started in just <br />3 simple steps.
              </h2>
              <p className="max-w-[487px] [font-family:'Manrope',Helvetica] text-xl font-medium leading-8 tracking-[0] text-[#5b5b5b] sm:text-[22px] sm:leading-8 lg:text-2xl lg:leading-9">
                No queues, no paperwork. Axoora gets you up and running in under
                60 seconds.
              </p>
            </header>
            <Button
              type="button"
              className="mt-2 inline-flex h-[44px] items-center justify-center gap-[7.94px] rounded-[100px] bg-[#0d95fe] px-6 py-[13.89px] shadow-[0px_0.99px_1.98px_#0000000d] hover:bg-[#0d95fe]/90 border-0"
            >
              <span className="text-[15px] [font-family:'Manrope',Helvetica] font-bold leading-[22.5px] tracking-[0] text-[#f2fafe]">
                Try it now
              </span>
              <ArrowUpRight className="h-4.5 w-4.5 stroke-[2.8] text-white" />
            </Button>
          </div>
          <div className="flex justify-center lg:justify-end relative z-10">
            <div className="relative w-full max-w-[460px] flex items-start justify-center">
              {/* Screen behind the hand */}
              <button
                type="button"
                aria-label="Play demo video"
                className="absolute z-0 pointer-events-auto transition-transform duration-300 hover:scale-[1.03] active:scale-95 overflow-hidden"
                style={{
                  top: "2.5%",
                  left: "15%",
                  width: "39.2%",
                  height: "58.4%",
                  borderRadius: "22px"
                }}
              >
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
                className="relative z-10 w-full h-auto object-contain object-top pointer-events-none"
              />
            </div>
          </div>
        </div>
        <div className="relative z-30 grid gap-[13px] md:grid-cols-2 xl:grid-cols-3 -mt-[40px]">
          {steps.map((step) => (
            <Card
              key={step.number}
              className={`rounded-[26px] border-0 shadow-none ${step.backgroundClass}`}
            >
              <CardContent className="flex min-h-[277px] items-center justify-center px-6 py-8 sm:px-8">
                <div
                  className={`flex w-full flex-col items-center gap-5 text-center ${step.contentWidthClass}`}
                >
                  <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[40px] bg-white px-3 py-2.5">
                    <span className="[font-family:'Manrope',Helvetica] text-xl font-bold leading-[30px] tracking-[0] text-[#0f0f0f]">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="self-stretch [font-family:'Manrope',Helvetica] text-xl font-bold leading-[30px] tracking-[0] text-black">
                    {step.title}
                  </h3>
                  <p className="self-stretch [font-family:'Manrope',Helvetica] text-base leading-6 tracking-[0] text-[#5b5b5b]">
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
