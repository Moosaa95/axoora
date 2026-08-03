import { Card, CardContent } from "../../../../components/ui/card";
import { Progress } from "../../../../components/ui/progress";

const payCircleMembers = [
  {
    name: "Amaka",
    initial: "A",
    bgColor: "bg-[#e8f5e9]",
    textColor: "text-[#43a047]",
    status: "Paid",
    paid: true,
    statusColor: "text-[#00a21b]",
  },
  {
    name: "Taiwo",
    initial: "T",
    bgColor: "bg-[#e3f2fd]",
    textColor: "text-[#1e88e5]",
    status: "Paid",
    paid: true,
    statusColor: "text-[#00a21b]",
  },
  {
    name: "Okeke",
    initial: "O",
    bgColor: "bg-[#fff3e0]",
    textColor: "text-[#fb8c00]",
    status: "Pending",
    paid: false,
    statusColor: "text-[#978570]",
  },
];

export const FAQSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-white py-[92px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center overflow-hidden px-4 sm:px-6 md:px-8 lg:px-12 xl:px-[120px]">
        <div className="inline-flex items-center justify-center rounded-[50px] bg-[#fafafc] px-[31px] py-3.5">
          <span className="[font-family:'Satoshi-Bold',Helvetica] text-center text-sm font-bold leading-[14.4px] tracking-[-0.42px] text-text-primary">
            Why Choose Us
          </span>
        </div>
        <header className="mt-[29px] flex max-w-[552px] flex-col items-center">
          <h2 className="[font-family:'Satoshi-Bold',Helvetica] text-center text-[28px] font-bold leading-[36px] tracking-[-1.20px] text-text-primary sm:text-[36px] sm:leading-[44px] lg:text-[40px] lg:leading-[50px]">
            Built for trust. Shaped by clarity.
          </h2>
          <p className="mt-5 max-w-[484px] [font-family:'Satoshi-Regular',Helvetica] text-center text-base font-normal leading-6 tracking-[0] text-[#252525]">
            Everything Axoora does is designed around one idea: your financial
            life should be clear, fast, and completely in your hands.
          </p>
        </header>

        {/* 3-Column Layout: Columns have equal height, cards within them stack */}
        <div className="mt-[75px] grid w-full grid-cols-1 gap-[19px] lg:grid-cols-3 items-stretch">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-[19px]">
            {/* Card 1: Fully licensed */}
            <Card className="relative overflow-hidden rounded-xl border-0 shadow-none bg-[#f8f8fe] h-auto min-h-[305px] lg:h-[370px]">
              <CardContent className="relative flex h-full flex-col items-center px-[26px] pb-[26px] pt-12">
                <div className="absolute -bottom-10 -left-9 h-[153px] w-[153px] rounded-full bg-[#0d95fe] opacity-30 blur-[39.43px]" />
                <div className="[font-family:'Manrope',Helvetica] text-center text-sm font-semibold leading-[14.4px] tracking-[0.14px] text-[#5b5b5b]">
                  Trusted & Rated
                </div>
                <h3 className="mt-[19px] max-w-[265px] [font-family:'Manrope',Helvetica] text-center text-[24px] font-bold leading-[28px] tracking-[-0.84px] text-[#0f0f0f] sm:text-[28px] sm:leading-[30px]">
                  Fully licensed. Fully accountable.
                </h3>
                <p className="mt-6 flex max-w-80 items-center justify-center [font-family:'Manrope',Helvetica] text-center text-sm font-normal leading-[21px] tracking-[0] text-[#5b5b5b]">
                  Financial services on Axoora are provided by Rubies Microfinance Bank Limited — a CBN-licensed institution. Your money has a legal home
                </p>
              </CardContent>
            </Card>

            {/* Card 2: Your money is protected */}
            <Card className="relative overflow-hidden rounded-xl border-0 bg-[#f8f9fd] shadow-none h-auto min-h-[461px] lg:h-[461px]">
              <CardContent className="relative flex h-full flex-col items-center px-[26px] pb-[45px] pt-[86px]">
                <div className="absolute -right-[164px] -top-[246px] h-[357px] w-[357px] rounded-full bg-[#0d95fe] opacity-30 blur-[92.01px]" />
                <h3 className="max-w-[265px] [font-family:'Manrope',Helvetica] text-center text-[24px] font-bold leading-[28px] tracking-[-0.84px] text-[#0f0f0f] sm:text-[28px] sm:leading-[30px]">
                  Your money is protected, always
                </h3>
                <p className="mt-[25px] flex max-w-80 items-center justify-center [font-family:'Manrope',Helvetica] text-center text-sm font-normal leading-[21px] tracking-[0] text-[#5b5b5b]">
                  Bank-grade encryption on every transaction. Biometric
                  authentication. Real-time fraud detection. Regulated under
                  Rubies Microfinance Bank Limited.
                </p>
                <div className="mt-[33px] flex w-full flex-col items-center gap-[17px]">
                  {["CBN Licensed", "256-bit Encrypted"].map((badge) => (
                    <div
                      key={badge}
                      className="flex h-[54px] w-full max-w-[272px] items-center justify-center border-[0.55px] border-solid border-[#e8f1ff] bg-[#ebf3f9] px-[13.19px] py-[7.69px] shadow-[0px_0.55px_1.1px_#0000000d]"
                    >
                      <span className="[font-family:'Manrope',Helvetica] text-sm font-medium leading-[21px] tracking-[0] text-[#0f0f0f]">
                        {badge}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-[19px]">
            {/* Card 3: Intelligent platform / Aura */}
            <Card className="relative overflow-hidden rounded-xl border-0 bg-[#eaf2ff] shadow-none h-auto min-h-[539px] lg:h-[597px]">
              <CardContent className="relative flex h-full flex-col items-center px-[26px] pb-[26px] pt-12">
                <div className="absolute left-0 top-[41px] h-[485px] w-[485px] rounded-full bg-[#0d95fe] opacity-[0.04] blur-[125px]" />
                <div className="[font-family:'Manrope',Helvetica] text-center text-sm font-semibold leading-[14.4px] tracking-[0.14px] text-[#5b5b5b]">
                  Intelligent platform
                </div>
                <h3 className="mt-[41px] max-w-[265px] [font-family:'Manrope',Helvetica] text-center text-[24px] font-bold leading-[28px] tracking-[-0.84px] text-[#0f0f0f] sm:text-[28px] sm:leading-[30px]">
                  Your financial aura, always working
                </h3>
                <p className="mt-[17px] flex max-w-80 items-center justify-center [font-family:'Manrope',Helvetica] text-center text-sm font-normal leading-[21px] tracking-[0] text-[#0f0f0f]">
                  Axoora combines the radiant trust of an aura with the calm clarity of an open sky — an AI-powered fintech platform built entirely around you.
                </p>
                <div className="relative mt-auto pt-[40px] flex items-center justify-center w-full">
                  <div className="absolute h-[167px] w-[167px] rounded-full border border-[#0d95fe]/10" />
                  <div className="absolute h-[217px] w-[217px] rounded-full border border-[#0d95fe]/5" />
                  <img
                    className="relative h-[167px] w-[167px] z-10"
                    alt="Aura icon"
                    src="/aura-icon.svg"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Card 4: Transfers */}
            <Card className="relative overflow-hidden rounded-xl border-0 bg-[#f8f8fe] shadow-none h-auto min-h-[234px] lg:h-[234px]">
              <CardContent className="relative flex h-full flex-col items-center px-[26px] py-8 justify-center">
                <div className="absolute -left-[229px] top-[216px] h-[211px] w-[211px] rounded-full bg-[#0d95fe] opacity-30 blur-[54.38px]" />
                <div className="absolute right-[-18px] top-[216px] h-[211px] w-[211px] rounded-full bg-[#0d95fe] opacity-30 blur-[54.38px]" />
                <div className="[font-family:'Manrope',Helvetica] text-center text-sm font-semibold leading-[14.4px] tracking-[0.14px] text-[#5b5b5b]">
                  Transfers
                </div>
                <h3 className="mt-4 [font-family:'Manrope',Helvetica] text-center text-[24px] font-bold leading-[28px] tracking-[-0.84px] text-[#0f0f0f] sm:text-[28px] sm:leading-[30px]">
                  Instant transfers.
                  <br />
                  Zero hidden fees.
                </h3>
                <p className="mt-4 flex max-w-[272px] items-center justify-center [font-family:'Manrope',Helvetica] text-center text-sm font-normal leading-[21px] tracking-[0] text-[#5b5b5b]">
                  Any bank. Any Axoora user. Money moves in seconds: not hours.
                  What you see is what you send.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-[19px]">
            {/* Card 5: Global data */}
            <Card className="relative overflow-hidden rounded-xl border-0 bg-[#f8f8fe] shadow-none h-auto min-h-[305px] lg:h-[277px]">
              <CardContent className="relative flex h-full flex-col items-center px-[26px] pb-[26px] pt-12">
                <div className="absolute right-[-77px] top-[174px] h-[211px] w-[211px] rounded-full bg-[#0d95fe] opacity-30 blur-[54.38px]" />
                <div className="[font-family:'Manrope',Helvetica] text-center text-sm font-semibold leading-[14.4px] tracking-[0.14px] text-[#5b5b5b]">
                  Trusted & Rated
                </div>
                <h3 className="mt-[25px] max-w-[265px] [font-family:'Manrope',Helvetica] text-center text-[24px] font-bold leading-[28px] tracking-[-0.84px] text-[#0f0f0f] sm:text-[28px] sm:leading-[30px]">
                  Global data in 100+ countries
                </h3>
                <p className="mt-6 flex max-w-80 items-center justify-center [font-family:'Manrope',Helvetica] text-center text-sm font-normal leading-[21px] tracking-[0] text-[#5b5b5b]">
                  CBN licensed, 256-bit encrypted, biometric protected — and loved by the people who use it every day.
                </p>
              </CardContent>
            </Card>

            {/* Card 6: Pay Circles / Group savings */}
            <Card className="relative overflow-hidden rounded-xl border-0 bg-[#f8f8fe] shadow-none h-auto min-h-[554px] lg:h-[554px]">
              <CardContent className="flex h-full flex-col items-center px-[19px] pb-[18px] pt-[21px]">
                <div className="[font-family:'Manrope',Helvetica] text-center text-sm font-semibold leading-[14.4px] tracking-[0.14px] text-[#5b5b5b]">
                  Pay Circles
                </div>
                <h3 className="mt-[13px] max-w-[265px] [font-family:'Manrope',Helvetica] text-center text-[24px] font-bold leading-[28px] tracking-[-0.84px] text-[#0f0f0f] sm:text-[28px] sm:leading-[30px]">
                  Group savings, made transparent
                </h3>
                <p className="mt-3.5 flex max-w-[349px] items-center justify-center [font-family:'Manrope',Helvetica] text-center text-sm font-normal leading-[21px] tracking-[0] text-[#0f0f0f]">
                  Axoora&apos;s digital ajo : create or join a Pay Circle, set
                  contribution schedules, and watch everyone&apos;s progress in
                  real time. No arguments, no missing funds.
                </p>
                <Card className="mt-auto w-full max-w-[318px] rounded-xl border-0 bg-[#f2f2ff] shadow-none">
                  <CardContent className="px-[17px] pb-[20px] pt-[17px]">
                    <div className="[font-family:'Manrope',Helvetica] text-left text-sm font-semibold leading-[14.4px] tracking-[0.14px] text-[#5b5b5b]">
                      Pay Circles
                    </div>
                    <div className="mt-5 flex flex-col gap-[5px]">
                      {payCircleMembers.map((member) => (
                        <div
                          key={member.name}
                          className="flex min-h-[26px] items-center justify-between"
                        >
                          <div className="inline-flex items-center gap-[11px]">
                            <div
                              className={`flex h-[28px] w-[28px] items-center justify-center rounded-full ${member.bgColor}`}
                            >
                              <span
                                className={`[font-family:'Manrope',Helvetica] text-xs font-bold ${member.textColor}`}
                              >
                                {member.initial}
                              </span>
                            </div>
                            <span className="[font-family:'Manrope',Helvetica] text-sm font-normal leading-[21px] tracking-[0] text-[#0f0f0f]">
                              {member.name}
                            </span>
                          </div>
                          {member.paid ? (
                            <div className="inline-flex items-center gap-[3px]">
                              <svg
                                width="12"
                                height="10"
                                viewBox="0 0 12 10"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M1 4.5L4 7.5L11 1"
                                  stroke="#00a21b"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className={`[font-family:'Manrope',Helvetica] text-sm font-normal leading-[21px] tracking-[0] ${member.statusColor}`}
                              >
                                {member.status}
                              </span>
                            </div>
                          ) : (
                            <span
                              className={`[font-family:'Manrope',Helvetica] text-sm font-normal leading-[21px] tracking-[0] ${member.statusColor}`}
                            >
                              {member.status}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-[32px] w-full flex flex-col items-start">
                      <div className="[font-family:'Manrope',Helvetica] text-sm font-semibold leading-[14.4px] tracking-[0.14px] text-[#5b5b5b]">
                        Pool total
                      </div>
                      <div className="mt-[7px] whitespace-nowrap [font-family:'Manrope',Helvetica] text-left text-[32.7px] font-semibold leading-[33.6px] tracking-[-1.5px] text-[#0f0f0f]">
                        ₦450,000
                      </div>
                    </div>
                    <div className="mt-[15px] w-full flex flex-col items-start">
                      <div className="w-full rounded-[50px] bg-[#92cfff]/20 overflow-hidden">
                        <Progress
                          value={78}
                          className="h-[5px] w-full rounded-[50px] bg-[#0d95fe]"
                        />
                      </div>
                      <div className="mt-[7px] [font-family:'Manrope',Helvetica] text-sm font-normal leading-[21px] tracking-[0] text-[#0f0f0f]">
                        Monthly Target
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
};
