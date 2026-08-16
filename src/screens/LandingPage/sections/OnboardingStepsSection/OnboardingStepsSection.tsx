import { useRef, useState } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { getStoreUrl } from "../../../../lib/links";
import { Play } from "lucide-react";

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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section
      id="how-it-works"
      className="relative w-full scroll-mt-28 overflow-hidden bg-white py-14 sm:py-16 lg:py-[74px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col px-5 sm:px-6 lg:px-8">
        <div className="relative z-10 grid items-center gap-10 pb-4 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:gap-4 lg:pb-6">
          
          {/* Header Texts */}
          <div className="relative z-20 flex flex-col items-start gap-3 pt-0 lg:max-w-[460px]">
            <div className="inline-flex items-center rounded-full bg-[#c8e8f7] px-4 py-2">
              <span className="whitespace-nowrap text-center [font-family:'Manrope',Helvetica] text-[11px] font-bold uppercase leading-none tracking-[0.14em] text-black">
                HOW IT WORKS
              </span>
            </div>
            <header className="flex flex-col gap-3">
              <h2 className="max-w-[430px] [font-family:'Manrope',Helvetica] text-[32px] font-extrabold leading-[1.08] tracking-[-0.045em] text-[#0f0f0f] sm:text-[38px] md:text-[42px] lg:text-[46px] lg:leading-[1.05]">
                Get started in just{" "}
                <span className="relative inline-block whitespace-nowrap">
                  <span className="relative z-10">3 simple steps.</span>
                  <svg
                    className="absolute -bottom-1 sm:-bottom-1.5 left-0 z-0 h-[8px] w-full text-[#0D95FE] sm:h-[10px]"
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
              </h2>
              <p className="max-w-[360px] [font-family:'Manrope',Helvetica] text-[14px] font-medium leading-[1.65] tracking-[0] text-[#5b5b5b] sm:text-[15px] lg:text-[16px]">
                No queues, no paperwork. Axoora gets you up and running in under
                60 seconds.
              </p>
            </header>
          </div>

          {/* Interactive Smartphone Video Display */}
          <div className="relative z-10 flex justify-center lg:justify-end w-full">
            {/* Soft Glow Ambient Background */}
            <div className="absolute -inset-8 bg-gradient-to-tr from-[#0D95FE]/20 to-[#C8E8F7]/20 blur-3xl rounded-full opacity-60 pointer-events-none" />

            {/* Bezel frame of the smartphone wrapper */}
            <div
              className="relative w-[240px] sm:w-[300px] lg:w-[330px] xl:w-[368px] aspect-[9/16] rounded-[30px] bg-[#020F2E] p-1.5 shadow-[0_25px_60px_-15px_rgba(2,15,46,0.35)] border border-white/15 z-10 transition-transform duration-500 hover:scale-[1.02] cursor-pointer"
              onClick={handlePlayPause}
            >
              {/* Speaker & Dynamic island notch */}
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-14 h-2.5 bg-black rounded-full z-30 flex items-center justify-center gap-0.5">
                <span className="w-0.5 h-0.5 rounded-full bg-[#1a2b4c]" />
                <span className="w-5 h-0.5 rounded-full bg-white/10" />
              </div>

              {/* Reflection / Gloss overlay */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/0 via-white/5 to-white/10 rounded-[30px] z-20" />

              {/* Action Pause Overlay */}
              {!isPlaying && (
                <div className="absolute inset-1.5 bg-black/40 flex items-center justify-center rounded-[24px] z-20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center text-[#020F2E] shadow-lg animate-ping absolute opacity-20"></div>
                  <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center text-[#020F2E] shadow-lg z-30">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                </div>
              )}

              {/* Main Screen Video content */}
              <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-black z-10 flex items-center justify-center">
                <video
                  ref={videoRef}
                  src="/get-started.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Action Step Cards */}
        <div className="relative z-30 mt-8 sm:mt-10 lg:mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-[13px]">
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
