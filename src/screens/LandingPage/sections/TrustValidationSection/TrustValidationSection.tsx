import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const cta = {
  label: "Try it now",
  iconSrc: "/call-made-8.png",
  iconAlt: "Call made",
};

export const TrustValidationSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#f3f3f3]">
      <Card className="w-full rounded-none border-0 shadow-none">
        <CardContent className="relative flex min-h-[320px] w-full items-center justify-center overflow-hidden px-4 py-20 sm:min-h-[420px] sm:px-6 md:min-h-[520px] lg:min-h-[620px] lg:px-8">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,149,254,1)_0%,rgba(7,95,190,1)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.49)_0%,rgba(0,0,0,0.49)_100%),url(..//frame-1321316276.png)_50%_50%_/_cover]" />
          <div className="relative z-10 flex max-w-[715.88px] flex-col items-center justify-center gap-6 text-center">
            <header className="flex flex-col items-center gap-6">
              <h2 className="[font-family:'Manrope',Helvetica] text-[28px] font-bold leading-[1.15] tracking-[-0.84px] text-white sm:text-[40px] md:text-[52px] lg:text-[62px] lg:tracking-[-1.86px]">
                Download the App
              </h2>
              <p className="[font-family:'Manrope',Helvetica] text-base font-medium leading-7 tracking-[0] text-white sm:text-xl sm:leading-8 md:text-[26px] md:leading-10 lg:text-[32px] lg:leading-[48px]">
                Send money, pay bills and save. Manage your money with AXOORA AI
              </p>
            </header>
            <Button
              type="button"
              className="h-auto gap-[7.94px] rounded-[7.94px] bg-cta px-[23.82px] py-[13.89px] shadow-[0px_0.99px_1.98px_#0000000d] hover:bg-cta/90"
            >
              <span className="[font-family:'Manrope',Helvetica] text-[15.9px] font-medium leading-[23.8px] tracking-[0] text-[#f2fafe]">
                {cta.label}
              </span>
              <img
                className="h-[20.76px] w-[20.76px]"
                alt={cta.iconAlt}
                src={cta.iconSrc}
              />
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
