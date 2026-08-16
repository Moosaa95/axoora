import { useState, useEffect } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";
import { Progress } from "../../../../components/ui/progress";
import { 
  Users, 
  TrendingUp, 
  Globe, 
  ArrowRight, 
  RotateCcw, 
  Wifi, 
  CheckCircle2, 
  QrCode, 
  Smartphone, 
  Sparkles,
  Info
} from "lucide-react";

// Types for Ajo simulation
interface Participant {
  name: string;
  initial: string;
  angle: number; // degrees
  payoutMonth: number;
}

// eSIM Countries
interface CountryPlan {
  name: string;
  code: string;
  flag: string;
  network: string;
  speed: string;
  plans: {
    id: string;
    size: string;
    validity: string;
    price: number; // Naira
  }[];
}

const eSIMCountries: CountryPlan[] = [
  {
    name: "United Kingdom",
    code: "GB",
    flag: "🇬🇧",
    network: "Axoora eSIM",
    speed: "5G / 4G LTE",
    plans: [
      { id: "uk-1", size: "1 GB", validity: "7 Days", price: 1800 },
      { id: "uk-2", size: "3 GB", validity: "15 Days", price: 4500 },
      { id: "uk-3", size: "10 GB", validity: "30 Days", price: 13500 },
      { id: "uk-4", size: "Unlimited", validity: "30 Days", price: 28000 },
    ]
  },
  {
    name: "United States",
    code: "US",
    flag: "🇺🇸",
    network: "T-Mobile & AT&T",
    speed: "5G Network",
    plans: [
      { id: "us-1", size: "1 GB", validity: "7 Days", price: 2200 },
      { id: "us-2", size: "3 GB", validity: "15 Days", price: 5400 },
      { id: "us-3", size: "10 GB", validity: "30 Days", price: 16000 },
      { id: "us-4", size: "Unlimited", validity: "30 Days", price: 34000 },
    ]
  },
  {
    name: "Canada",
    code: "CA",
    flag: "🇨🇦",
    network: "Rogers & Bell",
    speed: "5G Network",
    plans: [
      { id: "ca-1", size: "1 GB", validity: "7 Days", price: 2500 },
      { id: "ca-2", size: "3 GB", validity: "15 Days", price: 6000 },
      { id: "ca-3", size: "10 GB", validity: "30 Days", price: 18000 },
      { id: "ca-4", size: "Unlimited", validity: "30 Days", price: 38000 },
    ]
  },
  {
    name: "United Arab Emirates",
    code: "AE",
    flag: "🇦🇪",
    network: "du & Etisalat",
    speed: "5G Speed",
    plans: [
      { id: "ae-1", size: "1 GB", validity: "7 Days", price: 3200 },
      { id: "ae-2", size: "3 GB", validity: "15 Days", price: 7800 },
      { id: "ae-3", size: "10 GB", validity: "30 Days", price: 22000 },
      { id: "ae-4", size: "Unlimited", validity: "30 Days", price: 45000 },
    ]
  },
  {
    name: "Ghana",
    code: "GH",
    flag: "🇬🇭",
    network: "MTN Ghana & Telecel",
    speed: "4G LTE Speed",
    plans: [
      { id: "gh-1", size: "1 GB", validity: "7 Days", price: 1200 },
      { id: "gh-2", size: "3 GB", validity: "15 Days", price: 3000 },
      { id: "gh-3", size: "10 GB", validity: "30 Days", price: 9000 },
      { id: "gh-4", size: "Unlimited", validity: "30 Days", price: 20000 },
    ]
  },
  {
    name: "Kenya",
    code: "KE",
    flag: "🇰🇪",
    network: "Safaricom & Airtel",
    speed: "4G LTE Speed",
    plans: [
      { id: "ke-1", size: "1 GB", validity: "7 Days", price: 1400 },
      { id: "ke-2", size: "3 GB", validity: "15 Days", price: 3500 },
      { id: "ke-3", size: "10 GB", validity: "30 Days", price: 10500 },
      { id: "ke-4", size: "Unlimited", validity: "30 Days", price: 23000 },
    ]
  },
  {
    name: "South Africa",
    code: "ZA",
    flag: "🇿🇦",
    network: "MTN & Vodacom",
    speed: "5G / 4G LTE",
    plans: [
      { id: "za-1", size: "1 GB", validity: "7 Days", price: 1600 },
      { id: "za-2", size: "3 GB", validity: "15 Days", price: 4000 },
      { id: "za-3", size: "10 GB", validity: "30 Days", price: 12000 },
      { id: "za-4", size: "Unlimited", validity: "30 Days", price: 25000 },
    ]
  }
];

export const InteractivePlayground = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState<"ajo" | "savings" | "esim">("ajo");

  // --- AJO SIMULATOR STATE ---
  const [groupSize, setGroupSize] = useState<number>(5);
  const [contribution, setContribution] = useState<number>(20000);
  const [currentMonth, setCurrentMonth] = useState<number>(1);
  const [isAjoAnimating, setIsAjoAnimating] = useState<boolean>(false);
  const [ajoPayoutHistory, setAjoPayoutHistory] = useState<string[]>([]);
  const [animationStage, setAnimationStage] = useState<"idle" | "contributing" | "payout" | "completed">("idle");
  
  // Static names for mapping (excludes "You", which is inserted below)
  const participantNames = ["Tunde", "Fatima", "Chioma", "Okon", "Musa", "Zainab", "Kelechi", "Abiodun", "Aisha"];

  // Setup Pay Circle participants in a circle — "You" always holds a seat, and
  // every participant gets a unique, sequential payout month.
  const getParticipants = (): Participant[] => {
    const youIndex = Math.min(2, groupSize - 1);
    const participants: Participant[] = [];
    for (let i = 0; i < groupSize; i++) {
      const name = i === youIndex ? "You" : participantNames[i < youIndex ? i : i - 1];
      const initial = name.charAt(0);
      const angle = (i * 360) / groupSize;
      const payoutMonth = i + 1;
      participants.push({ name, initial, angle, payoutMonth });
    }
    return participants;
  };

  const participants = getParticipants();
  const potValue = groupSize * contribution;
  const currentPayoutRecipient = participants.find(p => p.payoutMonth === ((currentMonth - 1) % groupSize) + 1) || participants[0];

  const handleNextAjoMonth = () => {
    if (isAjoAnimating) return;
    setIsAjoAnimating(true);
    setAnimationStage("contributing");

    // Phase 1: Contribution animation (coins fly to center) - 1.2s
    setTimeout(() => {
      setAnimationStage("payout");
      // Phase 2: Payout animation (pot flies to recipient) - 1.2s
      setTimeout(() => {
        setAnimationStage("completed");
        setIsAjoAnimating(false);
        
        // Add to history log
        const logMsg = `Month ${currentMonth}: ${currentPayoutRecipient.name} received ₦${potValue.toLocaleString()}`;
        setAjoPayoutHistory(prev => [logMsg, ...prev].slice(0, 5));

        // Advance to next month (wrap around cycle)
        setCurrentMonth(prev => (prev >= groupSize ? 1 : prev + 1));
        setAnimationStage("idle");
      }, 1200);
    }, 1200);
  };

  const handleResetAjo = () => {
    setCurrentMonth(1);
    setAjoPayoutHistory([]);
    setAnimationStage("idle");
    setIsAjoAnimating(false);
  };


  // --- SAVINGS PLANNER STATE ---
  const [isIndividual, setIsIndividual] = useState<boolean>(true);
  const [savingsTarget, setSavingsTarget] = useState<number>(500000);
  const [durationMonths, setDurationMonths] = useState<number>(6);
  const interestRate = 0.15; // 15% P.A.

  // Savings Calculations
  const calculatedInterest = savingsTarget * (interestRate * (durationMonths / 12));
  const totalSavingsReturn = savingsTarget + calculatedInterest;
  const monthlyDeposit = savingsTarget / durationMonths;
  const weeklyDeposit = savingsTarget / (durationMonths * 4);


  // --- eSIM PLANNER STATE ---
  const [selectedCountry, setSelectedCountry] = useState<CountryPlan>(eSIMCountries[0]);
  const [selectedPlan, setSelectedPlan] = useState(eSIMCountries[0].plans[2]); // Default to 10GB
  const [compatibilityVerified, setCompatibilityVerified] = useState<boolean | null>(null);
  const [isCheckingCompatibility, setIsCheckingCompatibility] = useState<boolean>(false);
  const [eSimSetupStage, setESimSetupStage] = useState<"idle" | "scanning" | "installing" | "active">("idle");
  const [installationProgress, setInstallationProgress] = useState<number>(0);
  const [showPushNotification, setShowPushNotification] = useState<boolean>(false);

  // Update selected plan if country changes
  useEffect(() => {
    setSelectedPlan(selectedCountry.plans[2]);
    setESimSetupStage("idle");
    setInstallationProgress(0);
    setShowPushNotification(false);
  }, [selectedCountry]);

  const verifyDevice = () => {
    setIsCheckingCompatibility(true);
    setTimeout(() => {
      setIsCheckingCompatibility(false);
      setCompatibilityVerified(true);
    }, 1200);
  };

  const startESimActivation = () => {
    if (eSimSetupStage !== "idle") return;
    setESimSetupStage("scanning");
    
    // Step 1: Scanner runs for 2 seconds
    setTimeout(() => {
      setESimSetupStage("installing");
      
      // Step 2: Install progress runs for 3 seconds
      const interval = setInterval(() => {
        setInstallationProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setESimSetupStage("active");
            setShowPushNotification(true);
            // Hide notification after 5 seconds
            setTimeout(() => setShowPushNotification(false), 5000);
            return 100;
          }
          return prev + 5;
        });
      }, 150);
    }, 2000);
  };

  const resetESimSimulation = () => {
    setESimSetupStage("idle");
    setInstallationProgress(0);
    setShowPushNotification(false);
    setCompatibilityVerified(null);
  };

  return (
    <section 
      id="interactive-playground"
      className="relative w-full overflow-hidden bg-[#fafbfe] py-16 sm:py-20 lg:py-24 scroll-mt-20 font-sans"
    >
      {/* Visual background accents matching guidelines */}
      <div className="absolute left-[-150px] top-[10%] h-[300px] w-[300px] rounded-full bg-[#0C91FA]/10 blur-[100px] pointer-events-none" />
      <div className="absolute right-[-150px] bottom-[15%] h-[350px] w-[350px] rounded-full bg-[#C8E8F7]/30 blur-[100px] pointer-events-none" />
      
      {/* Inline styles for custom coin-flying animations */}
      <style>{`
        @keyframes flyToCenter {
          0% {
            transform: translate(var(--start-x), var(--start-y)) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(0px, 0px) scale(0.6);
            opacity: 0.8;
          }
        }
        @keyframes flyFromCenter {
          0% {
            transform: translate(0px, 0px) scale(0.6);
            opacity: 0.8;
          }
          100% {
            transform: translate(var(--end-x), var(--end-y)) scale(1.2);
            opacity: 1;
            box-shadow: 0 0 15px #0C91FA;
          }
        }
        .animate-coin-in {
          animation: flyToCenter 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        .animate-coin-out {
          animation: flyFromCenter 1s cubic-bezier(0.19, 1, 0.22, 1) forwards;
        }
        @keyframes scannerSweep {
          0% { top: 0%; }
          50% { top: 100%; }
          100% { top: 0%; }
        }
        .animate-scanner {
          animation: scannerSweep 2s ease-in-out infinite;
        }
        @keyframes subtleGlow {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(12, 145, 250, 0.4)); }
          50% { filter: drop-shadow(0 0 12px rgba(12, 145, 250, 0.8)); }
        }
        .active-glow {
          animation: subtleGlow 2s infinite;
        }
        @keyframes slideDownNotification {
          0% { transform: translateY(-120%); opacity: 0; }
          15%, 85% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(-120%); opacity: 0; }
        }
        .push-notification {
          animation: slideDownNotification 5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Main Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#C8E8F7]/60 px-4 py-1.5 mb-4 border border-[#0C91FA]/20">
            <Sparkles className="w-4 h-4 text-[#0C91FA]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#075FBE]">
              Interactive Sandbox
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#020F2E] leading-tight mb-4">
            Try Axoora AI Features Live
          </h2>
          
          <p className="text-base sm:text-lg text-gray-500 font-medium max-w-xl mx-auto">
            Interact with our simulated Pay Circle cycle, savings interest projection, and quick eSIM global travel activations.
          </p>
        </div>

        {/* Dynamic Tab Controls */}
        <div className="flex justify-center mb-10 max-sm:px-2">
          <div className="grid grid-cols-3 gap-1 bg-[#020F2E] p-1 rounded-2xl w-full max-w-[650px] shadow-lg border border-white/5">
            <button
              onClick={() => setActiveTab("ajo")}
              className={`flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 ${
                activeTab === "ajo"
                  ? "bg-[#0C91FA] text-white shadow-md"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Pay Circle</span>
            </button>
            <button
              onClick={() => setActiveTab("savings")}
              className={`flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 ${
                activeTab === "savings"
                  ? "bg-[#0C91FA] text-white shadow-md"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Saving Space</span>
            </button>
            <button
              onClick={() => setActiveTab("esim")}
              className={`flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 ${
                activeTab === "esim"
                  ? "bg-[#0C91FA] text-white shadow-md"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>eSIM Planner</span>
            </button>
          </div>
        </div>

        {/* Tab Content Box - Premium dark card for max visual punch */}
        <Card className="border-0 bg-[#020F2E] shadow-2xl rounded-[32px] overflow-hidden text-white relative min-h-[500px]">
          <div className="absolute right-0 top-0 w-[40%] aspect-square rounded-full bg-gradient-to-bl from-[#0C91FA]/20 to-transparent blur-[80px] pointer-events-none" />
          
          <CardContent className="p-6 sm:p-10 lg:p-12 z-10 relative">
            
            {/* ============================================================== */}
            {/* 1. AJO / PAY CIRCLE SIMULATOR TAB */}
            {/* ============================================================== */}
            {activeTab === "ajo" && (
              <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
                
                {/* Controls & Metrics Column */}
                <div className="flex flex-col gap-6">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                      Collaborative Savings (Pay Circle)
                    </h3>
                    <p className="text-sm sm:text-base text-gray-300">
                      Axoora automates your traditional thrift groups. Contributors chip in monthly, and one member takes turns receiving the lump-sum pot. Zero stress, full transparency.
                    </p>
                  </div>

                  <hr className="border-white/10" />

                  {/* Range Sliders */}
                  <div className="flex flex-col gap-5">
                    <div>
                      <div className="flex justify-between text-sm font-semibold mb-2">
                        <span className="text-gray-300">Group Members</span>
                        <span className="text-[#0C91FA] font-bold">{groupSize} Participants</span>
                      </div>
                      <input 
                        type="range" 
                        min="3" 
                        max="10" 
                        value={groupSize}
                        onChange={(e) => {
                          setGroupSize(parseInt(e.target.value));
                          setCurrentMonth(1);
                        }}
                        disabled={isAjoAnimating}
                        className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#0C91FA]"
                      />
                      <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                        <span>3 min</span>
                        <span>10 max</span>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm font-semibold mb-2">
                        <span className="text-gray-300">Monthly Contribution</span>
                        <span className="text-[#0C91FA] font-bold">₦{contribution.toLocaleString()} / person</span>
                      </div>
                      <input 
                        type="range" 
                        min="5000" 
                        max="100000" 
                        step="5000"
                        value={contribution}
                        onChange={(e) => {
                          setContribution(parseInt(e.target.value));
                          setCurrentMonth(1);
                        }}
                        disabled={isAjoAnimating}
                        className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#0C91FA]"
                      />
                      <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                        <span>₦5,000</span>
                        <span>₦100,000</span>
                      </div>
                    </div>
                  </div>

                  {/* Calculations Display */}
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Monthly Pot Value</div>
                      <div className="text-xl sm:text-2xl font-bold text-[#0C91FA]">
                        ₦{potValue.toLocaleString()}
                      </div>
                      <div className="text-[11px] text-gray-400 mt-1">Lump sum payout</div>
                    </div>
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Your Turn Month</div>
                      <div className="text-xl sm:text-2xl font-bold text-[#C8E8F7]">
                        Month {participants.find(p => p.name === "You")?.payoutMonth || 3}
                      </div>
                      <div className="text-[11px] text-gray-400 mt-1">Guaranteed payout date</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button 
                      onClick={handleNextAjoMonth}
                      disabled={isAjoAnimating}
                      className="flex-1 bg-[#0C91FA] hover:bg-[#0C91FA]/95 text-white font-bold h-12 rounded-xl transition-all duration-300 text-xs sm:text-sm border-0 flex items-center justify-center gap-2"
                    >
                      {isAjoAnimating ? (
                        <>
                          <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          <span>Simulating Cycle...</span>
                        </>
                      ) : (
                        <>
                          <span>Simulate Month {currentMonth} Payout</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </Button>
                    <button 
                      onClick={handleResetAjo}
                      disabled={isAjoAnimating}
                      className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors text-gray-300 hover:text-white"
                      title="Reset Cycle"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Interactive Circle visual Column */}
                <div className="flex flex-col items-center justify-center bg-white/5 rounded-[28px] p-6 border border-white/5 relative min-h-[380px] w-full max-w-[450px] mx-auto overflow-hidden">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6 absolute top-4">
                    Pay Circle Map
                  </div>
                  
                  {/* Circular SVG Area */}
                  <div className="w-[280px] h-[280px] relative select-none">
                    
                    {/* The circle perimeter path line */}
                    <div className="absolute inset-[30px] rounded-full border border-dashed border-white/20 pointer-events-none" />
                    
                    {/* Central Accumulator Pot */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-[#020F2E] border-2 border-dashed border-[#0C91FA] flex flex-col items-center justify-center shadow-2xl active-glow z-20">
                      <div className="text-[10px] font-bold text-gray-400 uppercase">Pot</div>
                      <div className="text-xs font-bold text-[#0C91FA] mt-0.5">
                        ₦{(animationStage === "contributing" || animationStage === "payout" ? potValue : 0).toLocaleString()}
                      </div>
                    </div>

                    {/* Render Participant Nodes */}
                    {participants.map((person, idx) => {
                      const radAngle = (person.angle - 90) * (Math.PI / 180);
                      const radius = 100; // Radius of node positioning
                      const x = 140 + radius * Math.cos(radAngle);
                      const y = 140 + radius * Math.sin(radAngle);
                      
                      const isRecipient = person.payoutMonth === ((currentMonth - 1) % groupSize) + 1;
                      const isYou = person.name === "You";

                      return (
                        <div 
                          key={person.name} 
                          className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-500 z-10"
                          style={{ left: `${x}px`, top: `${y}px` }}
                        >
                          {/* Outer ring showing payout month */}
                          <div 
                            className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                              isRecipient 
                                ? "border-[#0C91FA] bg-[#0C91FA]/20 scale-110 active-glow"
                                : isYou 
                                  ? "border-[#C8E8F7] bg-[#C8E8F7]/10" 
                                  : "border-white/10 bg-white/5"
                            }`}
                          >
                            <span className={`text-sm font-bold font-mono ${isRecipient ? "text-white" : isYou ? "text-[#C8E8F7]" : "text-gray-300"}`}>
                              {person.initial}
                            </span>
                          </div>
                          <span className={`text-[10px] mt-1.5 font-semibold tracking-wide ${isRecipient ? "text-[#0C91FA] font-bold" : isYou ? "text-[#C8E8F7]" : "text-gray-400"}`}>
                            {person.name}
                          </span>
                        </div>
                      );
                    })}

                    {/* Animated Coin Particles (SVG Overlay for flying effects) */}
                    {isAjoAnimating && (
                      <svg className="absolute inset-0 w-full h-full pointer-events-none z-30">
                        {/* Phase 1: Flying to Center Pot */}
                        {animationStage === "contributing" && participants.map((p, idx) => {
                          const radAngle = (p.angle - 90) * (Math.PI / 180);
                          const radius = 100;
                          const px = 140 + radius * Math.cos(radAngle);
                          const py = 140 + radius * Math.sin(radAngle);
                          
                          // Vector from node coordinates to center (140, 140)
                          const startX = px - 140;
                          const startY = py - 140;

                          return (
                            <circle
                              key={`coin-in-${idx}`}
                              r="5"
                              fill="#0C91FA"
                              cx="140"
                              cy="140"
                              className="animate-coin-in"
                              style={{
                                // Custom CSS custom properties
                                // @ts-ignore
                                "--start-x": `${startX}px`,
                                "--start-y": `${startY}px`,
                                animationDelay: `${idx * 80}ms`
                              }}
                            />
                          );
                        })}

                        {/* Phase 2: Pot flying to Recipient */}
                        {animationStage === "payout" && (() => {
                          const radAngle = (currentPayoutRecipient.angle - 90) * (Math.PI / 180);
                          const radius = 100;
                          const rx = 140 + radius * Math.cos(radAngle);
                          const ry = 140 + radius * Math.sin(radAngle);
                          
                          const endX = rx - 140;
                          const endY = ry - 140;

                          return (
                            <circle
                              r="8"
                              fill="#C8E8F7"
                              cx="140"
                              cy="140"
                              className="animate-coin-out"
                              style={{
                                // @ts-ignore
                                "--end-x": `${endX}px`,
                                "--end-y": `${ry - 140}px`
                              }}
                            />
                          );
                        })()}
                      </svg>
                    )}
                  </div>

                  {/* Dynamic Simulation Legend */}
                  <div className="w-full border-t border-white/5 mt-4 pt-4 text-center">
                    {animationStage === "idle" && (
                      <p className="text-xs text-gray-300 flex items-center justify-center gap-1.5">
                        <Info className="w-3.5 h-3.5 text-[#0C91FA]" />
                        <span>Ready. Next Payout Recipient: <span className="font-bold text-[#0C91FA]">{currentPayoutRecipient.name}</span></span>
                      </p>
                    )}
                    {animationStage === "contributing" && (
                      <p className="text-xs text-[#0C91FA] font-bold animate-pulse">
                        Collecting contributions into the Pot...
                      </p>
                    )}
                    {animationStage === "payout" && (
                      <p className="text-xs text-[#C8E8F7] font-bold animate-pulse">
                        Payout awarded to {currentPayoutRecipient.name}!
                      </p>
                    )}
                    
                    {/* Log History */}
                    {ajoPayoutHistory.length > 0 && (
                      <div className="mt-3 flex flex-col gap-1 text-[10px] text-gray-400 font-mono items-center max-h-[60px] overflow-hidden">
                        {ajoPayoutHistory.map((log, lIdx) => (
                          <div key={lIdx} className={lIdx === 0 ? "text-[#0C91FA] font-semibold" : ""}>
                            {log}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* ============================================================== */}
            {/* 2. SAVINGS PLANNER TAB */}
            {/* ============================================================== */}
            {activeTab === "savings" && (
              <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
                
                {/* Controls & Math Column */}
                <div className="flex flex-col gap-6">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                      Savings Goal & Yield Calculator
                    </h3>
                    <p className="text-sm sm:text-base text-gray-300">
                      Project your savings growth. Lock money away individually or join collaborative Pay Circles. Lock in high yield at a competitive <span className="text-[#0C91FA] font-bold">15% P.A.</span>
                    </p>
                  </div>

                  <hr className="border-white/10" />

                  {/* Toggle Mode */}
                  <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5 self-start">
                    <button
                      onClick={() => setIsIndividual(true)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                        isIndividual 
                          ? "bg-[#0C91FA] text-white" 
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      Individual Saving Space
                    </button>
                    <button
                      onClick={() => setIsIndividual(false)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                        !isIndividual 
                          ? "bg-[#0C91FA] text-white" 
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      Pay Circle (Group)
                    </button>
                  </div>

                  {/* Sliders */}
                  <div className="flex flex-col gap-5">
                    <div>
                      <div className="flex justify-between text-sm font-semibold mb-2">
                        <span className="text-gray-300">Savings Target Goal</span>
                        <span className="text-[#0C91FA] font-bold">₦{savingsTarget.toLocaleString()}</span>
                      </div>
                      <input 
                        type="range" 
                        min="50000" 
                        max="3000000" 
                        step="50000"
                        value={savingsTarget}
                        onChange={(e) => setSavingsTarget(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#0C91FA]"
                      />
                      <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                        <span>₦50,000</span>
                        <span>₦3,000,000</span>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm font-semibold mb-2">
                        <span className="text-gray-300">Duration Period</span>
                        <span className="text-[#0C91FA] font-bold">{durationMonths} Months</span>
                      </div>
                      <input 
                        type="range" 
                        min="1" 
                        max="12" 
                        value={durationMonths}
                        onChange={(e) => setDurationMonths(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#0C91FA]"
                      />
                      <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                        <span>1 Month</span>
                        <span>12 Months</span>
                      </div>
                    </div>
                  </div>

                  {/* Projections breakdown */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-2">
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Monthly Deposit</div>
                      <div className="text-lg font-bold text-white">
                        ₦{Math.round(monthlyDeposit).toLocaleString()}
                      </div>
                    </div>
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Weekly Deposit</div>
                      <div className="text-lg font-bold text-white">
                        ₦{Math.round(weeklyDeposit).toLocaleString()}
                      </div>
                    </div>
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/5 col-span-2 sm:col-span-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#0C91FA] mb-1">Interest Earned (15% P.A.)</div>
                      <div className="text-lg font-bold text-[#0C91FA]">
                        +₦{Math.round(calculatedInterest).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* SVG Visual Graph Column */}
                <div className="flex flex-col bg-white/5 rounded-[28px] p-6 sm:p-8 border border-white/5 w-full max-w-[450px] mx-auto min-h-[380px] justify-between relative overflow-hidden">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6 text-center">
                    Savings Return Projection
                  </div>

                  {/* Mockup App Goal Space Preview Card */}
                  <div className="bg-[#020F2E] border border-white/10 rounded-2xl p-5 shadow-2xl relative">
                    <div className="absolute right-4 top-4 bg-[#0C91FA]/10 border border-[#0C91FA]/30 rounded-full px-2 py-0.5 text-[9px] text-[#0C91FA] font-bold uppercase tracking-wide">
                      {isIndividual ? "Locked Space" : "Pay Circle"}
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#0C91FA] rounded-xl text-white">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">
                          {isIndividual ? "🌴 Island Getaway Goal" : "🏢 Team Office Rent Circle"}
                        </div>
                        <div className="text-[10px] text-gray-400">
                          Target date: {durationMonths} months from now
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar Visual */}
                    <div className="mt-6">
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-gray-300">Principal Deposit</span>
                        <span className="text-white font-bold">₦{savingsTarget.toLocaleString()}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
                        <div
                          className="h-full bg-white transition-all duration-500"
                          style={{ width: `${Math.min(100, (savingsTarget / totalSavingsReturn) * 100)}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                      <div>
                        <div className="text-[10px] text-gray-400">Total Yield Maturity</div>
                        <div className="text-base font-bold text-[#0C91FA]">
                          ₦{Math.round(totalSavingsReturn).toLocaleString()}
                        </div>
                      </div>
                      <div className="text-[10px] text-right text-gray-400">
                        Interest Bonus:<br />
                        <span className="font-bold text-[#C8E8F7]">+₦{Math.round(calculatedInterest).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Graph visualization (Proportion bar) */}
                  <div className="mt-6 flex flex-col gap-2">
                    <div className="flex justify-between text-[11px] font-bold text-gray-400 uppercase">
                      <span>Deposits (Principal)</span>
                      <span>Axoora Bonus (Yield)</span>
                    </div>

                    {/* Breakdown visual bar */}
                    <div className="h-6 w-full rounded-xl bg-white/5 border border-white/5 overflow-hidden flex text-[10px] font-bold text-center">
                      <div 
                        className="bg-[#0C91FA] text-white flex items-center justify-center transition-all duration-500"
                        style={{ width: `${(savingsTarget / totalSavingsReturn) * 100}%` }}
                      >
                        {Math.round((savingsTarget / totalSavingsReturn) * 100)}%
                      </div>
                      <div 
                        className="bg-[#C8E8F7] text-[#020F2E] flex items-center justify-center transition-all duration-500"
                        style={{ width: `${(calculatedInterest / totalSavingsReturn) * 100}%` }}
                      >
                        {Math.max(1, Math.round((calculatedInterest / totalSavingsReturn) * 100))}%
                      </div>
                    </div>
                    
                    <p className="text-[11px] text-gray-400 leading-normal text-center mt-2">
                      Projected based on a fixed 15% annual percentage yield, accrued monthly. Actual returns might vary based on contribution consistency.
                    </p>
                  </div>
                </div>

              </div>
            )}

            {/* ============================================================== */}
            {/* 3. eSIM PLANNER TAB */}
            {/* ============================================================== */}
            {activeTab === "esim" && (
              <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
                
                {/* Controls & Plan Selection Column */}
                <div className="flex flex-col gap-5">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                      Global Travel eSIM Plans
                    </h3>
                    <p className="text-sm sm:text-base text-gray-300">
                      Stay connected globally without physical SIMs or roaming charges. Instantly provision and activate data for 100+ countries straight from the app.
                    </p>
                  </div>

                  <hr className="border-white/10" />

                  {/* Dropdowns & Selects */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                        Select Destination
                      </label>
                      <select 
                        value={selectedCountry.name}
                        onChange={(e) => {
                          const found = eSIMCountries.find(c => c.name === e.target.value);
                          if (found) setSelectedCountry(found);
                        }}
                        disabled={eSimSetupStage !== "idle"}
                        className="w-full h-11 bg-white/5 border border-white/10 rounded-xl px-3 text-sm text-white font-semibold focus:outline-none focus:border-[#0C91FA]"
                      >
                        {eSIMCountries.map(c => (
                          <option key={c.name} value={c.name} className="bg-[#020F2E] text-white">
                            {c.flag} {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                        Network Partner
                      </label>
                      <div className="h-11 bg-white/5 border border-white/5 rounded-xl px-4 flex items-center justify-between text-xs text-gray-300 font-semibold">
                        <span>{selectedCountry.network}</span>
                        <span className="text-[#0C91FA] text-[10px] font-bold">{selectedCountry.speed}</span>
                      </div>
                    </div>
                  </div>

                  {/* Plan Cards */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                      Select Data Package
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {selectedCountry.plans.map((plan) => {
                        const isChosen = plan.id === selectedPlan.id;
                        return (
                          <button
                            key={plan.id}
                            onClick={() => setSelectedPlan(plan)}
                            disabled={eSimSetupStage !== "idle"}
                            className={`p-3.5 rounded-xl text-left border transition-all ${
                              isChosen 
                                ? "bg-[#0C91FA]/15 border-[#0C91FA] text-white shadow-lg"
                                : "bg-white/5 border-white/10 hover:border-white/20 text-gray-300 hover:text-white"
                            }`}
                          >
                            <div className="text-xs font-bold uppercase text-gray-400">Data Plan</div>
                            <div className="text-lg font-extrabold my-1">{plan.size}</div>
                            <div className="flex justify-between text-[11px] text-gray-400">
                              <span>{plan.validity}</span>
                              <span className="text-white font-bold font-mono">₦{plan.price.toLocaleString()}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Device Checker and Action */}
                  <div className="flex flex-col sm:flex-row gap-3 mt-1.5">
                    {!compatibilityVerified ? (
                      <Button
                        onClick={verifyDevice}
                        disabled={isCheckingCompatibility}
                        className="flex-1 bg-white/5 hover:bg-white/10 text-white font-bold h-12 rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2"
                      >
                        {isCheckingCompatibility ? (
                          <>
                            <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                            <span>Checking Compatibility...</span>
                          </>
                        ) : (
                          <>
                            <Smartphone className="w-4 h-4" />
                            <span>Verify Device Compatibility</span>
                          </>
                        )}
                      </Button>
                    ) : (
                      <div className="flex-1 h-12 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl px-4 flex items-center gap-2 text-xs font-bold font-sans">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        <span>Device Compatible (eSIM Supported)</span>
                      </div>
                    )}

                    <Button 
                      onClick={startESimActivation}
                      disabled={!compatibilityVerified || eSimSetupStage !== "idle"}
                      className={`flex-1 h-12 rounded-xl font-bold transition-all text-xs sm:text-sm border-0 flex items-center justify-center gap-2 ${
                        compatibilityVerified 
                          ? "bg-[#0C91FA] hover:bg-[#0C91FA]/95 text-white" 
                          : "bg-gray-700 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      <Wifi className="w-4 h-4" />
                      <span>Buy & Activate eSIM</span>
                    </Button>
                  </div>
                </div>

                {/* Simulated Phone Mockup Column */}
                <div className="flex items-center justify-center relative w-full max-w-[400px] mx-auto">
                  
                  {/* Push Notification Toast overlay */}
                  {showPushNotification && (
                    <div className="absolute top-[-30px] left-1/2 -translate-x-1/2 w-[90%] bg-white/95 backdrop-blur-md text-[#020F2E] p-4 rounded-2xl shadow-2xl flex gap-3 border border-white/20 z-50 push-notification">
                      <div className="h-10 w-10 rounded-full bg-[#0C91FA]/10 flex items-center justify-center shrink-0">
                        <Globe className="w-5 h-5 text-[#0C91FA]" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-0.5">
                          <span className="text-xs font-bold">Axoora eSIM</span>
                          <span className="text-[10px] text-gray-500">now</span>
                        </div>
                        <p className="text-[11px] font-medium leading-relaxed text-[#020F2E]">
                          Mobile plan installed successfully. Welcome to <strong>{selectedCountry.name}</strong>! High-speed 5G is now active.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Phone frame container */}
                  <div className="w-[280px] h-[540px] rounded-[44px] border-[10px] border-[#1e293b] bg-[#020F2E] relative overflow-hidden shadow-2xl flex flex-col z-20">
                    
                    {/* Speaker Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#1e293b] rounded-b-2xl z-30 flex items-center justify-center">
                      <div className="w-12 h-1 bg-gray-600 rounded-full mb-1" />
                    </div>

                    {/* Phone Screen Content */}
                    <div className="flex-1 flex flex-col pt-10 px-5 pb-6 text-white justify-between relative h-full">
                      
                      {/* Sim Status Bar */}
                      <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold px-1 mb-2">
                        <span>9:41</span>
                        <div className="flex items-center gap-1">
                          <Wifi className="w-3.5 h-3.5 text-white" />
                          <span>5G</span>
                          <div className="w-4 h-2 border border-gray-400 rounded-sm p-[1px] flex">
                            <div className="h-full w-3 bg-white" />
                          </div>
                        </div>
                      </div>

                      {/* Dynamic simulation stages */}
                      {eSimSetupStage === "idle" && (
                        <div className="flex-1 flex flex-col justify-center items-center text-center gap-4 py-4">
                          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl">
                            {selectedCountry.flag}
                          </div>
                          <div>
                            <div className="text-sm font-bold">{selectedCountry.name} eSIM</div>
                            <div className="text-[10px] text-gray-400 mt-1">{selectedCountry.network}</div>
                          </div>
                          
                          <div className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 mt-2">
                            <div className="text-[10px] text-gray-400">Selected Plan</div>
                            <div className="text-xl font-extrabold my-1">{selectedPlan.size}</div>
                            <div className="text-xs font-bold text-[#0C91FA]">
                              ₦{selectedPlan.price.toLocaleString()}
                            </div>
                          </div>

                          {!compatibilityVerified ? (
                            <p className="text-[10px] text-gray-400 leading-relaxed max-w-[200px] mt-2">
                              Please verify your device compatibility using the button on the left to purchase plan.
                            </p>
                          ) : (
                            <p className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 mt-2">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Device Ready. Click Buy to Install.
                            </p>
                          )}
                        </div>
                      )}

                      {eSimSetupStage === "scanning" && (
                        <div className="flex-1 flex flex-col justify-center items-center text-center gap-6 relative">
                          <div className="text-xs font-bold text-gray-300">Scanning Activation QR Code</div>
                          
                          {/* QR Code Graphic Frame */}
                          <div className="w-36 h-36 border-2 border-[#0C91FA] rounded-2xl p-3 bg-white relative overflow-hidden">
                            <QrCode className="w-full h-full text-[#020F2E]" />
                            {/* Scanning green line effect */}
                            <div className="absolute left-0 w-full h-[3px] bg-emerald-500 shadow-[0_0_10px_#10b981] animate-scanner" />
                          </div>
                          
                          <p className="text-[10px] text-gray-400 max-w-[180px]">
                            Scanning profile details securely from Axoora Telecom services...
                          </p>
                        </div>
                      )}

                      {eSimSetupStage === "installing" && (
                        <div className="flex-1 flex flex-col justify-center items-center text-center gap-6">
                          <div className="w-16 h-16 rounded-full border-4 border-dashed border-[#0C91FA] border-t-transparent animate-spin flex items-center justify-center">
                            <Globe className="w-6 h-6 text-[#0C91FA]" />
                          </div>
                          
                          <div>
                            <div className="text-xs font-bold">Installing eSIM Profile</div>
                            <div className="text-[10px] text-gray-400 mt-1">Registering profile on local carrier...</div>
                          </div>

                          <div className="w-full max-w-[160px] flex flex-col items-center gap-1.5">
                            <Progress value={installationProgress} className="h-1.5 w-full bg-white/10" />
                            <span className="text-[10px] font-mono text-gray-400">{installationProgress}%</span>
                          </div>
                        </div>
                      )}

                      {eSimSetupStage === "active" && (
                        <div className="flex-1 flex flex-col justify-center items-center text-center gap-6">
                          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                          </div>
                          
                          <div>
                            <div className="text-sm font-bold text-white">eSIM Activated Successfully</div>
                            <div className="text-[10px] text-emerald-400 font-bold mt-1">Connected & Active</div>
                          </div>

                          <div className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col gap-1.5 text-left text-[11px] text-gray-300 font-sans">
                            <div className="flex justify-between">
                              <span className="text-gray-400">Location:</span>
                              <span className="font-bold text-white">{selectedCountry.flag} {selectedCountry.name}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Carrier Network:</span>
                              <span className="font-bold text-white">{selectedCountry.network}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Data Remaining:</span>
                              <span className="font-bold text-[#0C91FA]">{selectedPlan.size}</span>
                            </div>
                          </div>

                          <Button
                            onClick={resetESimSimulation}
                            className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold h-9 px-4 rounded-xl text-[10px] transition-colors"
                          >
                            Reset eSIM Simulator
                          </Button>
                        </div>
                      )}

                      {/* Brand Watermark in mock phone */}
                      <div className="flex justify-center border-t border-white/5 pt-3">
                        <img src="/logo-white.svg" className="h-4 w-auto opacity-35" alt="Axoora Logo" />
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </CardContent>
        </Card>

      </div>
    </section>
  );
};
