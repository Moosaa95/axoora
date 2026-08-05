import { Briefcase, PieChart, Users, Wallet } from "lucide-react";
import { Card, CardContent } from "../../../../components/ui/card";
import { FINANCE_EMAIL } from "../../../../lib/links";

const businessHighlights = [
  {
    title: "Team & Payroll Payments",
    description: "Pay staff and vendors in bulk, right from one dashboard.",
    icon: Users,
  },
  {
    title: "Dedicated Business Wallet",
    description: "Keep business funds separate, organized, and always in view.",
    icon: Wallet,
  },
  {
    title: "Business Insights",
    description: "Track cash flow and spending with clarity, in real time.",
    icon: PieChart,
  },
];

export const AxooraBusinessSection = (): JSX.Element => {
  return (
    <section className="relative w-full overflow-hidden bg-[#020F2E] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="pointer-events-none absolute -left-[10%] top-[10%] h-[280px] w-[280px] rounded-full bg-[linear-gradient(180deg,rgba(13,149,254,1)_0%,rgba(7,95,190,1)_100%)] opacity-40 blur-[160px]" />
      <div className="pointer-events-none absolute -right-[10%] bottom-[5%] h-[280px] w-[280px] rounded-full bg-[linear-gradient(180deg,rgba(13,149,254,1)_0%,rgba(7,95,190,1)_100%)] opacity-30 blur-[160px]" />

      <div className="relative mx-auto flex w-full max-w-[1000px] flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 border border-white/10">
          <Briefcase className="h-4 w-4 text-[#0D95FE]" />
          <span className="[font-family:'Manrope',Helvetica] text-sm font-bold tracking-[-0.42px] text-white">
            AXOORA BUSINESS
          </span>
          <span className="[font-family:'Manrope',Helvetica] rounded-full bg-[#0D95FE] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white">
            COMING SOON
          </span>
        </div>

        <h2 className="mt-6 [font-family:'Satoshi-Bold',Helvetica] text-[28px] font-bold leading-[36px] tracking-[-1.20px] text-white sm:text-[36px] sm:leading-[44px] lg:text-[40px] lg:leading-[50px]">
          Your business deserves the same clarity
        </h2>
        <p className="mt-4 max-w-[560px] [font-family:'Manrope',Helvetica] text-base font-medium leading-6 text-[#c8d3e0] sm:text-lg sm:leading-[27px]">
          Alongside personal banking, we're building AXOORA Business — a dedicated
          space to manage payments, payroll, and cash flow with the same
          intelligence and calm you already trust AXOORA for.
        </p>

        <div className="mt-12 grid w-full grid-cols-1 gap-5 sm:grid-cols-3">
          {businessHighlights.map((item) => (
            <Card
              key={item.title}
              className="border border-white/10 bg-white/[0.04] shadow-none rounded-[20px]"
            >
              <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#0D95FE]/15 text-[#0D95FE]">
                  <item.icon className="h-5 w-5" strokeWidth={2.2} />
                </div>
                <h3 className="[font-family:'Manrope',Helvetica] text-sm font-bold text-white">
                  {item.title}
                </h3>
                <p className="[font-family:'Manrope',Helvetica] text-sm font-medium leading-5 text-[#c8d3e0]">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <a
          href={`mailto:${FINANCE_EMAIL}?subject=${encodeURIComponent(
            "Notify me when AXOORA Business launches",
          )}`}
          className="mt-10 inline-flex h-[48px] items-center justify-center rounded-full bg-[#0D95FE] px-8 [font-family:'Manrope',Helvetica] text-[15px] font-bold text-white shadow-[0px_0.99px_1.98px_#0000000d] transition-all hover:bg-[#0D95FE]/90"
        >
          Get Notified At Launch
        </a>
      </div>
    </section>
  );
};
