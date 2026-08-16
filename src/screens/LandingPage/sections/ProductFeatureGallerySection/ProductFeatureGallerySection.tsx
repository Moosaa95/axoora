import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  Copy,
  Gift,
  Globe,
  Loader2,
  MessageSquare,
  MoreVertical,
  Search,
  Sparkles,
  Star,
  Users,
  Wifi,
} from "lucide-react";
import { APP_STORE_URL, PLAY_STORE_URL, getStoreUrl } from "../../../../lib/links";

/* ── Shared phone shell — matches the flat, notch-less bezel used across the
   original phone screenshots (thin black frame, large rounded corners). ── */
const PhoneShell = ({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}): JSX.Element => (
  <div className={`${className} relative aspect-[349/579]`}>
    <div className="relative h-full w-full rounded-[13%] bg-black p-[2.6%] shadow-[0_25px_60px_-15px_rgba(2,15,46,0.35)]">
      <div
        className="relative flex h-full w-full flex-col overflow-hidden rounded-[11%] bg-[#F7F7F7] text-[#0F0F0F]"
        style={{ fontFamily: "Satoshi, sans-serif" }}
      >
        {children}
      </div>
    </div>
  </div>
);

const PhoneStatusBar = (): JSX.Element => (
  <div className="flex shrink-0 items-center justify-between px-[9%] pb-1 pt-[7%] text-[8px] font-bold">
    <span>9:41</span>
    <div className="flex items-center gap-1">
      <div className="flex items-end gap-[1.5px]">
        <span className="h-1 w-[2.5px] rounded-sm bg-[#0F0F0F]" />
        <span className="h-1.5 w-[2.5px] rounded-sm bg-[#0F0F0F]" />
        <span className="h-2 w-[2.5px] rounded-sm bg-[#0F0F0F]" />
        <span className="h-2.5 w-[2.5px] rounded-sm bg-[#0F0F0F]" />
      </div>
      <Wifi className="h-2.5 w-2.5" />
      <span className="h-2 w-3.5 rounded-[2px] border border-[#0F0F0F] p-[1px]">
        <span className="block h-full w-full rounded-[1px] bg-[#0F0F0F]" />
      </span>
    </div>
  </div>
);

const PhoneScreenHeader = ({
  title,
  right,
}: {
  title: string;
  right?: React.ReactNode;
}): JSX.Element => (
  <div className="flex shrink-0 items-center justify-between px-[9%] pb-3 pt-1">
    <ChevronLeft className="h-3.5 w-3.5" />
    <span className="text-[11px] font-bold">{title}</span>
    {right ?? <span className="w-3.5" />}
  </div>
);

/* Advances through a list of frame durations (ms), looping forever. */
const useFrameLoop = (durations: number[]): number => {
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => {
      setFrame((f) => (f + 1) % durations.length);
    }, durations[frame]);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frame]);
  return frame;
};

/* ── 1. Chat with AXOORA AI — live typed conversation ───────────────── */
interface ChatFlowMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  type?: "text" | "success";
}

const ChatFlowPhone = ({ className }: { className: string }): JSX.Element => {
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState<ChatFlowMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTo({ top: feedRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isTyping]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    switch (step) {
      case 0:
        setMessages([]);
        setIsTyping(true);
        timer = setTimeout(() => setStep(1), 1400);
        break;
      case 1:
        setIsTyping(false);
        setMessages([{ id: "1", sender: "ai", text: "Hi Samiu! Need help with anything today?" }]);
        timer = setTimeout(() => setStep(2), 1400);
        break;
      case 2:
        setMessages((prev) => [...prev, { id: "2", sender: "user", text: "Pay my DSTV bill" }]);
        timer = setTimeout(() => setStep(3), 1100);
        break;
      case 3:
        setIsTyping(true);
        timer = setTimeout(() => setStep(4), 1500);
        break;
      case 4:
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          { id: "3", sender: "ai", text: "Sure! That's ₦19,000 from your Main Wallet. Confirm?" },
        ]);
        timer = setTimeout(() => setStep(5), 1500);
        break;
      case 5:
        setMessages((prev) => [...prev, { id: "4", sender: "user", text: "Yes, go ahead" }]);
        timer = setTimeout(() => setStep(6), 1100);
        break;
      case 6:
        setIsTyping(true);
        timer = setTimeout(() => setStep(7), 1600);
        break;
      case 7:
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          { id: "5", sender: "ai", text: "Bill paid! New balance ₦165,500.00", type: "success" },
        ]);
        timer = setTimeout(() => setStep(8), 4200);
        break;
      case 8:
        timer = setTimeout(() => setStep(0), 700);
        break;
    }

    return () => clearTimeout(timer);
  }, [step]);

  return (
    <PhoneShell className={className}>
      <PhoneStatusBar />
      <div className="flex min-h-0 flex-1 flex-col px-[6%] pb-[4%]">
        <div className="mb-2 flex items-center gap-2 border-b border-gray-200/50 px-1 pb-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0C91FA]/10 text-[#0C91FA]">
            <MessageSquare className="h-3.5 w-3.5 fill-[#0C91FA]/20" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold leading-none">AXOORA.AI</span>
            <span className="mt-0.5 flex items-center gap-0.5 text-[8px] font-bold leading-none text-emerald-500">
              <span className="h-1 w-1 animate-ping rounded-full bg-emerald-500"></span>
              Online
            </span>
          </div>
        </div>

        <div ref={feedRef} className="flex flex-1 flex-col gap-2 overflow-y-auto px-1 pr-1.5">
          {messages.map((message) => {
            const isAi = message.sender === "ai";
            return (
              <div
                key={message.id}
                className={`chat-flow-bubble flex max-w-[85%] flex-col ${isAi ? "items-start self-start" : "items-end self-end"}`}
              >
                {message.type === "success" ? (
                  <div className="flex w-[80%] items-start gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-2.5 shadow-md text-emerald-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <div className="flex-1">
                      <div className="text-[9px] font-bold leading-tight text-emerald-900">Payment Confirmed</div>
                      <p className="mt-0.5 text-[8px] leading-tight text-emerald-700">{message.text}</p>
                    </div>
                  </div>
                ) : (
                  <div
                    className={`p-2 px-3 text-[9px] font-medium leading-relaxed shadow-sm ${
                      isAi
                        ? "rounded-2xl rounded-tl-sm border border-gray-200/50 bg-white text-gray-800"
                        : "rounded-2xl rounded-tr-sm bg-[#0D95FE] text-white"
                    }`}
                  >
                    {message.text}
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="chat-flow-bubble flex w-fit items-center gap-1.5 self-start rounded-2xl border border-gray-200/50 bg-white p-2 px-3.5 shadow-sm">
              <div className="chat-flow-dot h-1 w-1 rounded-full bg-gray-400" style={{ animationDelay: "0ms" }} />
              <div className="chat-flow-dot h-1 w-1 rounded-full bg-gray-400" style={{ animationDelay: "150ms" }} />
              <div className="chat-flow-dot h-1 w-1 rounded-full bg-gray-400" style={{ animationDelay: "300ms" }} />
            </div>
          )}
        </div>

        <div className="z-20 flex items-center gap-1.5 border-t border-gray-200/50 bg-[#F7F7F7] px-1 pt-2">
          <div className="flex h-6 flex-1 items-center rounded-full border border-gray-200 bg-white px-3 text-[9px] font-medium text-gray-400">
            Message Axoora AI...
          </div>
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0D95FE] text-white shadow-sm">
            <Sparkles className="h-3 w-3 fill-white/20" />
          </div>
        </div>
      </div>
    </PhoneShell>
  );
};

/* ── 2. Pay Bills — live airtime purchase flow ──────────────────────── */
const PAY_BILLS_DURATIONS = [1300, 1100, 900, 900, 1300, 2600, 600];

const PayBillsFlowPhone = ({ className }: { className: string }): JSX.Element => {
  const frame = useFrameLoop(PAY_BILLS_DURATIONS);
  const networks = ["MTN", "Airtel", "Glo", "9mobile"] as const;
  const selectedNetwork = frame >= 1 && frame < 6 ? "Airtel" : "MTN";
  const phoneFilled = frame >= 2 && frame < 6;
  const amountFilled = frame >= 3 && frame < 6;
  const loading = frame === 4;
  const success = frame === 5;

  return (
    <PhoneShell className={className}>
      <PhoneStatusBar />
      <PhoneScreenHeader title="Pay Bills" />
      <div className="flex min-h-0 flex-1 flex-col gap-3 px-[9%] pb-[6%]">
        <div className="flex rounded-full bg-white p-1 text-[8px] font-semibold shadow-sm">
          <span className="flex-1 rounded-full bg-[#e8f4ff] py-1.5 text-center text-[#0d95fe]">Airtime</span>
          <span className="flex-1 py-1.5 text-center text-gray-400">Data</span>
          <span className="flex-1 py-1.5 text-center text-gray-400">TV</span>
          <span className="flex-1 py-1.5 text-center text-gray-400">Power</span>
        </div>

        <div>
          <div className="mb-1.5 text-[8px] font-bold text-gray-500">Select Network</div>
          <div className="grid grid-cols-4 gap-1.5">
            {networks.map((n) => (
              <div
                key={n}
                className={`flex flex-col items-center gap-1 rounded-lg border bg-white py-2 transition-colors duration-300 ${
                  selectedNetwork === n ? "border-[#0d95fe] shadow-sm" : "border-gray-100"
                }`}
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gray-100 text-[6px] font-bold">
                  {n[0]}
                </span>
                <span className="text-[6.5px] font-semibold text-gray-600">{n}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1 text-[8px] font-bold text-gray-500">Phone Number</div>
          <div className="rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-[9px] font-medium text-gray-700">
            {phoneFilled ? "0803 000 0000" : <span className="text-gray-300">0803 000 0000</span>}
          </div>
        </div>

        <div>
          <div className="mb-1 text-[8px] font-bold text-gray-500">Amount</div>
          <div className="rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-[9px] font-medium text-gray-700">
            {amountFilled ? "₦1,000" : <span className="text-gray-300">1,000</span>}
          </div>
        </div>

        <div className="mt-auto flex items-center justify-center gap-1.5 rounded-full bg-[#0d95fe] py-2.5 text-[9px] font-bold text-white shadow-sm">
          {loading ? (
            <>
              <Loader2 className="h-3 w-3 animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <span>Continue</span>
          )}
        </div>
      </div>

      {success && (
        <div className="chat-flow-bubble absolute inset-x-[9%] bottom-[10%] flex items-start gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-2.5 shadow-lg text-emerald-800">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
          <div className="flex-1">
            <div className="text-[9px] font-bold leading-tight text-emerald-900">Airtime Purchased</div>
            <p className="mt-0.5 text-[8px] leading-tight text-emerald-700">₦1,000 sent to 0803 000 0000</p>
          </div>
        </div>
      )}
    </PhoneShell>
  );
};

/* ── 3. Saving Space / Pay Circle — live contribution flow ──────────── */
const SAVINGS_DURATIONS = [1500, 700, 2000, 1300, 600];

const SavingsFlowPhone = ({ className }: { className: string }): JSX.Element => {
  const frame = useFrameLoop(SAVINGS_DURATIONS);
  const contributed = frame >= 2 && frame < 4;
  const contributeActive = frame === 1;
  const balance = contributed ? 876706 : 856706;

  return (
    <PhoneShell className={className}>
      <PhoneStatusBar />
      <PhoneScreenHeader title="Build Paradigm HQ" right={<MoreVertical className="h-3.5 w-3.5" />} />
      <div className="flex min-h-0 flex-1 flex-col gap-3 px-[9%] pb-[6%]">
        {contributed && (
          <div className="chat-flow-bubble flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2 shadow-sm text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
            <p className="text-[8px] font-bold leading-tight text-emerald-800">+₦20,000 contributed to the circle</p>
          </div>
        )}
        <div className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
          <div className="flex flex-col items-center gap-1.5 border-b border-gray-100 pb-3 text-center">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e8f0ff] text-[#0d95fe]">
              <Star className="h-3 w-3 fill-current" />
            </div>
            <div className="text-[9px] font-bold">Build Paradigm HQ</div>
            <div className="text-[7px] text-gray-400">Balance</div>
            <div className="text-[13px] font-extrabold tabular-nums transition-all duration-500">
              ₦{balance.toLocaleString()}.00
            </div>
          </div>
          <div className="flex items-center justify-between pt-2 text-[7px]">
            <span className="flex items-center gap-1 text-gray-500">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              Active
            </span>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 font-bold text-gray-500">Owner</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 text-center text-[7px] font-semibold">
          <div
            className={`flex flex-col items-center gap-1 rounded-xl border bg-white py-2 transition-colors duration-300 ${
              contributeActive ? "border-[#0d95fe] shadow-sm" : "border-gray-100"
            }`}
          >
            <span className="text-[#0d95fe]">+</span>
            <span className="text-gray-600">Contribute</span>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-xl border border-gray-100 bg-white py-2">
            <Users className="h-2.5 w-2.5 text-[#0d95fe]" />
            <span className="text-gray-600">Payout</span>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-xl border border-gray-100 bg-white py-2">
            <ArrowUpRight className="h-2.5 w-2.5 text-[#0d95fe]" />
            <span className="text-gray-600">Invite</span>
          </div>
        </div>

        <div className="flex justify-between border-b border-gray-200 pb-1.5 text-[7.5px] font-semibold text-gray-400">
          <span className="border-b-2 border-[#0F0F0F] pb-1.5 text-[#0F0F0F]">Overview</span>
          <span>Contribution</span>
          <span>Payouts</span>
          <span>Members</span>
        </div>
      </div>
    </PhoneShell>
  );
};

/* ── 4. AXOORA eSIM — live activation flow ──────────────────────────── */
const ESIM_DURATIONS = [1300, 900, 1400, 1600, 2400, 600];

const ESimFlowPhone = ({ className }: { className: string }): JSX.Element => {
  const frame = useFrameLoop(ESIM_DURATIONS);
  const destinations = [
    { flag: "🇺🇸", name: "United States" },
    { flag: "🇪🇸", name: "Spain" },
    { flag: "🇹🇷", name: "Türkiye" },
    { flag: "🇬🇧", name: "United Kingdom" },
  ];
  const selecting = frame === 1;
  const provisioning = frame === 2;
  const installing = frame === 3;
  const active = frame === 4;

  if (provisioning || installing || active) {
    return (
      <PhoneShell className={className}>
        <PhoneStatusBar />
        <PhoneScreenHeader title="Get data plan" />
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-[9%] pb-[10%] text-center">
          {active ? (
            <>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              </div>
              <div>
                <div className="text-[10px] font-bold">🇬🇧 United Kingdom eSIM Active</div>
                <div className="mt-1 text-[8px] text-emerald-600 font-bold">Connected · High-speed 5G</div>
              </div>
            </>
          ) : (
            <>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-[#0d95fe] border-t-transparent animate-spin">
                <Globe className="h-4 w-4 text-[#0d95fe]" />
              </div>
              <div className="text-[9px] font-bold text-gray-600">
                {provisioning ? "Provisioning eSIM..." : "Installing profile..."}
              </div>
              {installing && (
                <div className="h-1.5 w-[70%] overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full w-[65%] rounded-full bg-[#0d95fe] transition-all duration-700" />
                </div>
              )}
            </>
          )}
        </div>
      </PhoneShell>
    );
  }

  return (
    <PhoneShell className={className}>
      <PhoneStatusBar />
      <PhoneScreenHeader title="Get data plan" />
      <div className="flex min-h-0 flex-1 flex-col gap-3 px-[9%] pb-[6%]">
        <div className="flex rounded-full bg-white p-1 text-[8px] font-semibold shadow-sm">
          <span className="flex-1 rounded-full bg-[#e8f4ff] py-1.5 text-center text-[#0d95fe]">Country</span>
          <span className="flex-1 py-1.5 text-center text-gray-400">Region</span>
          <span className="flex-1 py-1.5 text-center text-gray-400">Global</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-2.5 py-1.5 text-[8px] text-gray-400">
          <Search className="h-2.5 w-2.5" />
          <span>Search for a country</span>
        </div>
        <div>
          <div className="mb-1.5 text-[8px] font-bold text-gray-500">Popular Destinations</div>
          <div className="flex flex-col gap-1.5">
            {destinations.map((d) => {
              const isUk = d.name === "United Kingdom";
              const isSelected = isUk && selecting;
              return (
                <div
                  key={d.name}
                  className={`flex items-center justify-between rounded-lg border bg-white px-2.5 py-2 transition-colors duration-300 ${
                    isSelected ? "border-[#0d95fe] shadow-sm" : "border-gray-100"
                  }`}
                >
                  <span className="flex items-center gap-1.5 text-[8.5px] font-semibold text-gray-700">
                    <span>{d.flag}</span>
                    {d.name}
                  </span>
                  <span className="text-gray-300">›</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </PhoneShell>
  );
};

/* ── 5. Insights — live spending breakdown reveal ───────────────────── */
const INSIGHTS_DURATIONS = [200, 3800, 500];

const INSIGHTS_STATS = [
  { label: "Active Automations", value: "2" },
  { label: "Active Automations", value: "2" },
  { label: "Active Paycircle", value: "7" },
  { label: "Total Transactions", value: "205" },
];

const INSIGHTS_CATEGORIES = [
  { label: "Credit", amount: "₦856,706.00", pct: 70, color: "bg-emerald-500" },
  { label: "Debit", amount: "₦856,706.00", pct: 45, color: "bg-[#0d95fe]" },
  { label: "Bill Payment", amount: "₦856,706.00", pct: 55, color: "bg-amber-400" },
  { label: "Others", amount: "₦2,600", pct: 4, color: "bg-red-400" },
];

const InsightsFlowPhone = ({ className }: { className: string }): JSX.Element => {
  const frame = useFrameLoop(INSIGHTS_DURATIONS);
  const grown = frame === 1;

  return (
    <PhoneShell className={className}>
      <PhoneStatusBar />
      <PhoneScreenHeader title="Insights" />
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 px-[9%] pb-[6%]">
        <div className="grid grid-cols-2 gap-1.5">
          {INSIGHTS_STATS.map((stat, i) => (
            <div key={i} className="rounded-xl border border-gray-100 bg-white px-2.5 py-2">
              <div className="text-[10px] font-extrabold">{stat.value}</div>
              <div className="text-[6.5px] font-semibold text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="flex-1 rounded-xl border border-gray-100 bg-white p-2.5">
          <div className="mb-2 text-[8px] font-bold text-gray-600">Spending Categories</div>
          <div className="flex flex-col gap-2">
            {INSIGHTS_CATEGORIES.map((cat) => (
              <div key={cat.label}>
                <div className="mb-1 flex justify-between text-[7.5px] font-semibold text-gray-600">
                  <span>{cat.label}</span>
                  <span>{cat.amount}</span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full transition-all duration-[1200ms] ease-out ${cat.color}`}
                    style={{ width: grown ? `${cat.pct}%` : "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PhoneShell>
  );
};

/* ── 6. Referrals — live earnings ticker ────────────────────────────── */
const REFERRALS_DURATIONS = [1800, 2600, 1300, 600];

const ReferralsFlowPhone = ({ className }: { className: string }): JSX.Element => {
  const frame = useFrameLoop(REFERRALS_DURATIONS);
  const joined = frame >= 1 && frame < 3;
  const toastVisible = frame === 1;

  return (
    <PhoneShell className={className}>
      <PhoneStatusBar />
      <PhoneScreenHeader title="Referrals" />
      <div className="flex min-h-0 flex-1 flex-col gap-3 px-[9%] pb-[6%]">
        {toastVisible && (
          <div className="chat-flow-bubble flex items-center gap-2 rounded-2xl border border-[#0d95fe]/20 bg-[#e8f4ff] px-3 py-2 shadow-sm">
            <span className="text-[13px] leading-none">🎉</span>
            <p className="text-[8px] font-bold leading-tight text-[#075FBE]">Aisha joined using your code! +500 pts</p>
          </div>
        )}
        <div className="flex overflow-hidden rounded-xl border border-gray-100 bg-white">
          <div className="flex-1 flex-col items-center gap-0.5 border-r border-gray-100 py-2.5 text-center">
            <div className="text-[11px] font-extrabold tabular-nums transition-all duration-500">
              {joined ? "500" : "0"}
            </div>
            <div className="text-[6.5px] font-semibold text-gray-400">Points Earned</div>
          </div>
          <div className="flex-1 flex-col items-center gap-0.5 py-2.5 text-center">
            <div className="text-[11px] font-extrabold tabular-nums transition-all duration-500">
              {joined ? "1" : "0"}
            </div>
            <div className="text-[6.5px] font-semibold text-gray-400">Friends Referred</div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-3">
          <div className="text-[7px] text-gray-400">Your Referral Code</div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-[10px] font-extrabold tracking-wide">PCSHDJDIDSSS</span>
            <Copy className="h-3 w-3 text-gray-400" />
          </div>
        </div>

        <div className="rounded-full bg-[#0d95fe] py-2.5 text-center text-[9px] font-bold text-white shadow-sm">
          Share with Friends
        </div>

        <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-2.5">
          <div className="flex items-center gap-2">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#e8f4ff] text-[#0d95fe]">
              <Gift className="h-2.5 w-2.5" />
            </div>
            <div>
              <div className="text-[8px] font-bold">Redeem Points</div>
              <div className="text-[6.5px] text-gray-400">Need {joined ? "500" : "1,000"} more pts to redeem</div>
            </div>
          </div>
        </div>
      </div>
    </PhoneShell>
  );
};

const featureCards = [
  {
    eyebrow: "AI ASSISTANT",
    title: "Chat with AXOORA AI to send, save and pay bills with ease",
    description:
      "Interact with your money conversationally. Ask Axoora AI to make transfers, track savings, pay bills, or activate eSIMs instantly through chat.",
    background: "bg-[#f2e7f6]",
    accentFrame: "/chat-with-axoora-icon.svg",
    Phone: ChatFlowPhone,
    reverse: false,
    phoneWrapperClass:
      "relative flex min-h-[320px] items-end justify-center lg:min-h-[420px] pt-8 lg:pt-0 lg:justify-end -mb-8 sm:-mb-10 lg:-mb-[60px]",
    phoneFrameClass:
      "relative flex items-end justify-center lg:justify-end w-full lg:w-auto h-full",
    phoneImageClass: "w-[220px] sm:w-[280px] lg:w-[349px]",
  },
  {
    eyebrow: "BILL PAYMENTS",
    title: "Pay Bills With Ease",
    description:
      "Top up airtime, buy data, pay electricity, cable TV, and other bills. Set up automations to never miss a payment again.",
    background: "bg-[#f4f6fa]",
    accentFrame: "/pay-bills-icon.svg",
    Phone: PayBillsFlowPhone,
    reverse: true,
    phoneWrapperClass:
      "relative flex min-h-[320px] items-end justify-center lg:min-h-[420px] -mb-8 sm:-mb-10 lg:-mb-[60px]",
    phoneFrameClass:
      "relative flex items-end justify-center w-full lg:w-auto h-full",
    phoneImageClass: "w-[220px] sm:w-[280px] lg:w-[349px]",
  },
  {
    eyebrow: "SAVINGS",
    title: "Saving Space and Pay Circles",
    description:
      "Create your Saving Space to save individually or with Pay circle for group contributions – secure, simple, and transparent.",
    background: "bg-[#eef1ff]",
    accentFrame: "/savings-icon.svg",
    Phone: SavingsFlowPhone,
    reverse: false,
    phoneWrapperClass:
      "relative flex min-h-[320px] items-end justify-center lg:min-h-[420px] -mb-8 sm:-mb-10 lg:-mb-[60px]",
    phoneFrameClass:
      "relative flex items-end justify-center w-full lg:w-auto h-full",
    phoneImageClass: "w-[220px] sm:w-[280px] lg:w-[349px]",
  },
  {
    eyebrow: "AXOORA eSIM",
    title: "AXOORA eSIM - Instant Data. Global Reach. Zero Stress.",
    description:
      "AXOORA eSIM gives you affordable high-speed data in 100+ countries – no roaming fees, no physical SIM. Activate in seconds right in the AXOORA AI App, top up with your wallet, and stay online for maps, WhatsApp, emails, social media and more.",
    background: "bg-white",
    accentFrame: "/esim-icon.svg",
    Phone: ESimFlowPhone,
    reverse: true,
    phoneWrapperClass:
      "relative flex min-h-[320px] items-end justify-center lg:min-h-[420px] -mb-8 sm:-mb-10 lg:-mb-[60px]",
    phoneFrameClass:
      "relative flex items-end justify-center w-full lg:w-auto h-full",
    phoneImageClass: "w-[220px] sm:w-[280px] lg:w-[349px]",
    wideText: true,
  },
  {
    eyebrow: "INSIGHTS",
    title: "Keep track of your money",
    description: "Get summary of your finances right on the app",
    background: "bg-white",
    accentFrame: "/insights-icon.svg",
    Phone: InsightsFlowPhone,
    reverse: false,
    phoneWrapperClass:
      "relative flex min-h-[320px] items-end justify-center lg:min-h-[420px] -mb-8 sm:-mb-10 lg:-mb-[60px]",
    phoneFrameClass:
      "relative flex items-end justify-center w-full lg:w-auto h-full",
    phoneImageClass: "w-[220px] sm:w-[280px] lg:w-[349px]",
  },
  {
    eyebrow: "REFERRALS",
    title: "Invite Friends & Earn Rewards For Life",
    description:
      "Share your referral code with friends and family, and earn a bonus every single time they make a transfer — not just once, but for as long as they keep using AXOORA. The more they transact, the more you earn.",
    background: "bg-[#e9f4f9]",
    accentFrame: "/referrals-icon.svg",
    Phone: ReferralsFlowPhone,
    reverse: true,
    phoneWrapperClass:
      "relative flex min-h-[320px] items-end justify-center lg:min-h-[420px] -mb-8 sm:-mb-10 lg:-mb-[60px]",
    phoneFrameClass:
      "relative flex items-end justify-center w-full lg:w-auto h-full",
    phoneImageClass: "w-[220px] sm:w-[280px] lg:w-[349px]",
    eyebrowSemibold: true,
    titleManrope: true,
    bodyNormal: true,
  },
];

export const ProductFeatureGallerySection = (): JSX.Element => {
  return (
    <section id="product-features" className="w-full overflow-hidden rounded-t-[48px] bg-[#f3f3f5] md:rounded-t-[72px] lg:rounded-t-[100px]">
      <style>{`
        @keyframes chatFlowBubble {
          0% { transform: scale(0.9) translateY(8px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        .chat-flow-bubble {
          animation: chatFlowBubble 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes chatFlowDot {
          0%, 100% { transform: translateY(0px); opacity: 0.4; }
          50% { transform: translateY(-3px); opacity: 1; }
        }
        .chat-flow-dot {
          animation: chatFlowDot 1.2s infinite ease-in-out;
        }
      `}</style>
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
                  className={`absolute top-0 z-0 hidden h-20 w-24 lg:block xl:h-[110px] xl:w-36 ${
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
                    className={`relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left gap-10 ${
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
                      <card.Phone className={card.phoneImageClass} />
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
