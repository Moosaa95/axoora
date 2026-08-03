import { Card, CardContent } from "../../../../components/ui/card";
import { getStoreUrl } from "../../../../lib/links";

const steps = [
  {
    number: "1",
    title: "Download the App",
    description: (
      <>
        Tap <a href={getStoreUrl()} target="_blank" rel="noopener noreferrer" className="font-bold text-[#0D95FE] hover:underline">"Try It Now"</a> and grab
        the Axoora app from the App Store or Google Play.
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

export const OnboardingStepsSection = (): JSX.Element => {
  return (
    <section
      id="how-it-works"
      className="relative w-full scroll-mt-28 overflow-hidden bg-white py-14 sm:py-16 lg:py-[74px]">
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
                Get started in just
                <br />
                <span>3 simple steps.</span>
              </h2>
              <p className="max-w-[360px] [font-family:'Manrope',Helvetica] text-[14px] font-medium leading-[1.65] tracking-[0] text-[#5b5b5b] sm:text-[15px] lg:text-[16px]">
                No queues, no paperwork. Axoora gets you up and running in under
                60 seconds.
              </p>
            </header>
          </div>

          <div className="relative z-10 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] -translate-y-2 items-start justify-center sm:-translate-y-3 lg:max-w-[460px] lg:-translate-y-4">
              <video
                src="/how_it_works.mp4"
                autoPlay
                loop
                muted
                playsInline
                controls
                className="w-full rounded-[28px] object-cover shadow-[0_20px_60px_rgba(15,15,15,0.12)]"
              />
            </div>
          </div>
        </div>

        <div className="relative z-30 mt-[-8px] grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-[13px]">
          {steps.map((step) => (
            <Card
              key={step.number}
              className={`rounded-[26px] border-0 shadow-lg ${step.backgroundClass}`}>
              <CardContent className="flex min-h-[210px] items-center justify-center px-6 py-7 sm:px-7">
                <div
                  className={`flex w-full flex-col items-center gap-4 text-center ${step.contentWidthClass}`}>
                  <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white shadow-sm">
                    <span className="[font-family:'Manrope',Helvetica] text-[14px] font-bold leading-none tracking-[0] text-[#0f0f0f]">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="[font-family:'Manrope',Helvetica] text-[15px] font-bold leading-[1.2] tracking-[0] text-black">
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
