import { Button } from "../../../../components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { PLAY_STORE_URL } from "../../../../lib/links";

const steps = [
  {
    number: "1",
    title: "Download the App",
    description: (
      <>
        Tap <strong className="text-[#0D95FE]">"Try It Now"</strong> and grab
        the Axoora app from the App Store or Google Play.
      </>
    ),
    bg: "bg-[#f2e7f6]",
  },
  {
    number: "2",
    title: "KYC Verification",
    description:
      "Complete your verification and get your account ready in less than a minute.",
    bg: "bg-[#f2f2f2]",
  },
  {
    number: "3",
    title: "Make Transactions",
    description:
      "Send money, buy airtime, or pay bills securely with a quick chat.",
    bg: "bg-[#eef1ff]",
  },
];

const OVERLAP = 180;

export const OnboardingStepsSection = (): JSX.Element => {
  return (
    <section
      id="how-it-works"
      className="relative w-full scroll-mt-28 overflow-hidden bg-white"
    >
      <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-12">

        {/* ── TOP ROW ─────────────────────────────────────────────── */}
          <div
            className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-start gap-0 pt-16 sm:pt-20 pb-20 sm:pb-24 lg:pb-[180px]"
          >
          {/* LEFT: Copy */}
          <div className="flex flex-col items-start text-left max-w-[430px] pt-4 relative z-20">
            <span className="bg-[#c8e8f7] text-[#006699] text-[11px] font-extrabold uppercase px-4 py-2 rounded-full tracking-widest mb-5 font-sans">
              HOW IT WORKS
            </span>

            <h2 className="text-[28px] sm:text-[34px] md:text-[42px] font-bold tracking-tight text-[#0F0F0F] mb-4 leading-[1.18] font-sans">
              Get started in just
              <br />
              <span>3 simple steps.</span>
            </h2>

            <p className="text-[#555] text-base leading-relaxed mb-8 max-w-[340px] font-sans">
              No queues, no paperwork. Axoora gets you up and running in under
              60 seconds.
            </p>

            <Button
              asChild
              className="h-[44px] rounded-full bg-[#0D95FE] px-6 hover:bg-[#0D95FE]/90 transition-all duration-300 font-bold text-white shadow-md text-[13.5px] flex items-center gap-1.5 border-0"
            >
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                <span>Try it now</span>
                <ArrowUpRight className="h-4 w-4 lg:h-4.5 lg:w-4.5 stroke-[2.8]" />
              </a>
            </Button>
          </div>

          {/* RIGHT: Hand + Phone */}
          <div className="hidden lg:flex justify-center lg:justify-end absolute right-0 top-0 w-[50%] pointer-events-none select-none z-10"
            style={{ bottom: -OVERLAP }}
          >
            <div className="relative w-[420px] xl:w-[460px] h-full flex items-start justify-center">
              <img
                src="/get-hand.svg"
                alt="Hand holding iPhone"
                className="w-full h-auto object-contain object-top"
                style={{ maxHeight: "none" }}
              />

              <button
                type="button"
                aria-label="Play demo video"
                className="absolute z-10 pointer-events-auto transition-transform duration-300 hover:scale-[1.03] active:scale-95 shadow-md rounded-[22px] overflow-hidden"
                style={{
                  top: "3.2%",
                  left: "14%",
                  right: "13%",
                  height: "54%",
                }}
              >
                <img
                  src="/get-screen.svg"
                  alt="Phone screen"
                  className="w-full h-full object-cover"
                />
              </button>
            </div>
          </div>

          {/* Mobile: show hand above cards inline */}
          <div className="flex lg:hidden justify-center mt-8 mb-4 pointer-events-none select-none relative z-10">
            <div className="relative w-[280px] sm:w-[320px]">
              <img
                src="/get-hand.svg"
                alt="Hand holding iPhone"
                className="w-full h-auto"
              />
              <button
                type="button"
                aria-label="Play demo video"
                className="absolute z-10 pointer-events-auto rounded-[18px] overflow-hidden"
                style={{
                  top: "3.2%",
                  left: "14%",
                  right: "13%",
                  height: "54%",
                }}
              >
                <img
                  src="/get-screen.svg"
                  alt="Phone screen"
                  className="w-full h-full object-cover"
                />
              </button>
            </div>
          </div>
        </div>

        {/* ── CARDS ROW ──────────────────────────────────────────── */}
        <div
          className="relative z-30 -mt-20 sm:-mt-24 lg:-mt-[180px] grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-[13px]"
        >
          {steps.map((step) => (
            <div
              key={step.number}
              className={`${step.bg} rounded-[26px] p-8 flex flex-col items-center text-center shadow-lg border border-white/40 backdrop-blur-sm`}
            >
              <div className="h-[46px] w-[46px] rounded-full bg-white flex items-center justify-center text-[18px] font-bold text-[#0F0F0F] mb-5 shadow-sm">
                {step.number}
              </div>
              <h3 className="text-[18px] font-bold text-[#0F0F0F] mb-3 font-sans leading-snug">
                {step.title}
              </h3>
              <p className="text-[#5b5b5b] text-[14px] leading-[1.65] max-w-[220px] font-sans font-medium">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom padding for the section */}
        <div className="h-12 sm:h-16 lg:h-20" />
      </div>
    </section>
  );
};
