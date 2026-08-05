import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../../components/ui/button";
import { 
  ArrowUpRight, 
  Menu, 
  X, 
  TrendingUp, 
  Users, 
  CheckCircle2, 
  MessageSquare, 
  Sparkles 
} from "lucide-react";
import { getStoreUrl } from "../../../../lib/links";

const navItems = ["How It Works", "Interactive Hub", "About", "FAQ", "Contact Us"];

const getNavHref = (item: string): string => {
  if (item === "About") return "/about";
  if (item === "Contact Us") return "/contact";
  if (item === "How It Works") return "#how-it-works";
  if (item === "Interactive Hub") return "#interactive-playground";
  return `#${item.toLowerCase().replace(/\s+/g, "-")}`;
};

// Types for chat simulator
interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  type?: "text" | "card" | "success" | "options";
  cardData?: {
    balance: string;
    goals: number;
    title: string;
  };
  options?: string[];
}

export const HeroFinancialAssistantSection = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // --- CHAT SIMULATOR STATE ---
  const [step, setStep] = useState(0);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  // Scroll chat simulator container to bottom smoothly
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [chatMessages, isTyping]);

  // Chat simulator script loops infinitely
  useEffect(() => {
    let timer: any;
    
    switch (step) {
      case 0:
        setChatMessages([]);
        setIsTyping(true);
        timer = setTimeout(() => setStep(1), 1600);
        break;
      case 1:
        setIsTyping(false);
        setChatMessages([
          {
            id: "1",
            sender: "ai",
            text: "Good Morning, Samiu Salihu! Here's your financial snapshot for today:"
          }
        ]);
        timer = setTimeout(() => setStep(2), 1400);
        break;
      case 2:
        setIsTyping(true);
        timer = setTimeout(() => setStep(3), 1600);
        break;
      case 3:
        setIsTyping(false);
        setChatMessages(prev => [
          ...prev,
          {
            id: "2",
            sender: "ai",
            text: "",
            type: "card",
            cardData: {
              balance: "₦184,500.00",
              goals: 3,
              title: "Main Wallet"
            }
          }
        ]);
        timer = setTimeout(() => setStep(4), 1600);
        break;
      case 4:
        setIsTyping(true);
        timer = setTimeout(() => setStep(5), 1800);
        break;
      case 5:
        setIsTyping(false);
        setChatMessages(prev => [
          ...prev,
          {
            id: "3",
            sender: "ai",
            text: "Would you like me to make a quick contribution to your Office Ajo Circle?"
          }
        ]);
        timer = setTimeout(() => setStep(6), 1200);
        break;
      case 6:
        setChatMessages(prev => [
          ...prev,
          {
            id: "4",
            sender: "ai",
            text: "",
            type: "options",
            options: ["Yes, pay ₦20,000", "No, remind me later"]
          }
        ]);
        timer = setTimeout(() => setStep(7), 2400);
        break;
      case 7:
        // Simulate option click
        setChatMessages(prev => {
          const filtered = prev.filter(m => m.type !== "options");
          return [
            ...filtered,
            {
              id: "5",
              sender: "user",
              text: "Yes, pay ₦20,000"
            }
          ];
        });
        timer = setTimeout(() => setStep(8), 1200);
        break;
      case 8:
        setIsTyping(true);
        timer = setTimeout(() => setStep(9), 1800);
        break;
      case 9:
        setIsTyping(false);
        setChatMessages(prev => [
          ...prev,
          {
            id: "6",
            sender: "ai",
            text: "Processing payment securely... ⚡️"
          }
        ]);
        timer = setTimeout(() => setStep(10), 1200);
        break;
      case 10:
        setIsTyping(true);
        timer = setTimeout(() => setStep(11), 1800);
        break;
      case 11:
        setIsTyping(false);
        setChatMessages(prev => [
          ...prev,
          {
            id: "7",
            sender: "ai",
            text: "₦20,000 Ajo contribution successful! Remaining wallet balance: ₦164,500.00.",
            type: "success"
          }
        ]);
        timer = setTimeout(() => setStep(12), 5500);
        break;
      case 12:
        timer = setTimeout(() => setStep(0), 1000);
        break;
    }

    return () => clearTimeout(timer);
  }, [step]);

  return (
    <section className="relative w-full overflow-hidden bg-[#f9fafc] py-6 sm:py-8 lg:py-10">
      {/* Visual background accents and animations */}
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(1deg); }
        }
        @keyframes float-medium {
          0%, 100% { transform: translateY(0px) rotate(-6deg); }
          50% { transform: translateY(-11px) rotate(-5deg); }
        }
        @keyframes float-slower {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-6px) rotate(-1deg); }
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-medium 4.8s ease-in-out infinite;
        }
        .animate-float-slower {
          animation: float-slower 7.2s ease-in-out infinite;
        }
        @keyframes typing-dot {
          0%, 100% { transform: translateY(0px); opacity: 0.4; }
          50% { transform: translateY(-3px); opacity: 1; }
        }
        .dot-bounce {
          animation: typing-dot 1.2s infinite ease-in-out;
        }
        @keyframes bubble-appear {
          0% { transform: scale(0.9) translateY(8px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        .animate-bubble {
          animation: bubble-appear 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Light vertical grid line background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px)`,
          backgroundSize: "48px 100%",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col px-4 sm:px-6 lg:px-12">
        {/* Top Navbar Capsule */}
        <header className="w-full mb-12 sm:mb-16 lg:mb-20">
          <nav className="mx-auto flex h-[68px] w-full max-w-[1200px] items-center justify-between gap-2 rounded-full border border-white/5 bg-[#020F2E] pl-5 pr-3 shadow-xl sm:gap-6 sm:pl-8">
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Scroll to top"
                className="bg-transparent border-0 p-0 cursor-pointer"
              >
                <img
                  className="h-[30px] w-auto shrink-0 select-none"
                  alt="axoora logo"
                  src="/logo-white.svg"
                />
              </button>
            </div>
            
            <ul className="hidden flex-1 items-center justify-center gap-8 lg:gap-10 lg:flex">
              {navItems.map((item) => (
                <li key={item}>
                  {item === "About" ? (
                    <Link
                      to="/about"
                      className="text-[13.5px] font-normal tracking-[0.1px] text-gray-300 transition-colors hover:text-white font-sans"
                    >
                      {item}
                    </Link>
                  ) : item === "Contact Us" ? (
                    <Link
                      to="/contact"
                      className="text-[13.5px] font-normal tracking-[0.1px] text-gray-300 transition-colors hover:text-white font-sans"
                    >
                      {item}
                    </Link>
                  ) : (
                    <a
                      href={getNavHref(item)}
                      className="text-[13.5px] font-normal tracking-[0.1px] text-gray-300 transition-colors hover:text-white font-sans"
                    >
                      {item}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 lg:gap-3">
              <Button
                asChild
                className="flex h-[36px] lg:h-[44px] shrink-0 rounded-full bg-[#0D95FE] px-4 lg:px-6 hover:bg-[#0D95FE]/95 transition-all duration-300 font-bold text-white shadow-md text-[12px] lg:text-[13px] items-center gap-1.5 border-0 tracking-wide"
              >
                <a href={getStoreUrl()} target="_blank" rel="noopener noreferrer">
                  <span>Try it now</span>
                  <ArrowUpRight className="h-4 w-4 lg:h-4.5 lg:w-4.5 stroke-[2.8]" />
                </a>
              </Button>
              <button 
                type="button"
                className="flex lg:hidden items-center justify-center p-1.5 text-white hover:bg-white/10 rounded-full transition-colors"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </nav>
        </header>

        {/* Hero Copy / Typography */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto px-4">
          <h1 className="text-[40px] sm:text-[60px] md:text-[72px] font-bold tracking-tight text-[#0F0F0F] leading-[1.1] mb-6 font-sans">
            Your AI Powered{" "}
            <span className="relative inline-block mt-1 sm:mt-0">
              <span className="relative z-10">Financial</span>
              <svg 
                className="absolute -bottom-1.5 sm:-bottom-2.5 left-0 w-full h-[10px] sm:h-[12px] text-[#0D95FE] z-0" 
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
            {" "}Assistant
          </h1>

          <p className="text-base sm:text-lg text-gray-500 font-normal max-w-xl leading-relaxed mb-12">
            Send money, pay bills, and manage your <br className="hidden sm:inline" /> finances with ease.
          </p>
        </div>

        {/* Visual Mockup Area with HTML and CSS animated overlays */}
        <div className="relative mx-auto mt-6 mb-10 sm:mb-0 w-full max-w-[886px] aspect-[886/489] max-sm:aspect-[886/550] select-none">
          
          {/* Base Phone Wrapper Container */}
          <div className="absolute left-1/2 bottom-0 w-[43.23%] aspect-[383/489] -translate-x-1/2 z-10">
            {/* Phone Mockup Frame */}
            <img
              src="/hero-phone-mockup.svg"
              alt="Phone Mockup"
              className="w-full h-full object-contain pointer-events-none"
            />
            
            {/* Live Typing Chat display inside phone screen */}
            <div 
              className="absolute top-[4.4%] left-[6.1%] right-[6.1%] bottom-[4.4%] rounded-[24px] sm:rounded-[32px] bg-[#F7F7F7] overflow-hidden flex flex-col pt-8 sm:pt-9 px-3 pb-3 text-[#0F0F0F] z-10"
              style={{
                fontFamily: "Satoshi, sans-serif"
              }}
            >
              {/* Chat Header */}
              <div className="flex items-center gap-2 border-b border-gray-200/50 pb-2 mb-2 px-1">
                <div className="h-6 w-6 rounded-full bg-[#0C91FA]/10 flex items-center justify-center text-[#0C91FA]">
                  <MessageSquare className="w-3.5 h-3.5 fill-[#0C91FA]/20" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] sm:text-xs font-bold leading-none">AXOORA.AI</span>
                  <span className="text-[7px] sm:text-[8px] text-emerald-500 font-bold flex items-center gap-0.5 mt-0.5 leading-none">
                    <span className="h-1 w-1 bg-emerald-500 rounded-full animate-ping"></span>
                    Online
                  </span>
                </div>
              </div>

              {/* Chat Messages Feed */}
              <div 
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto flex flex-col gap-2.5 px-1 pr-1.5 scrollbar-thin scrollbar-thumb-gray-200"
              >
                {chatMessages.map((message) => {
                  const isAi = message.sender === "ai";
                  return (
                    <div 
                      key={message.id}
                      className={`flex flex-col max-w-[85%] ${isAi ? "items-start self-start" : "items-end self-end"} animate-bubble`}
                    >
                      {message.text && (
                        <div 
                          className={`p-2 px-3 text-[9px] sm:text-[10px] leading-relaxed shadow-sm font-medium ${
                            isAi 
                              ? "bg-white text-gray-800 border border-gray-200/50 rounded-2xl rounded-tl-sm" 
                              : "bg-[#0D95FE] text-white rounded-2xl rounded-tr-sm"
                          }`}
                        >
                          {message.text}
                        </div>
                      )}

                      {/* Mockup Snaphot Card bubble */}
                      {message.type === "card" && message.cardData && (
                        <div className="w-[170px] sm:w-[195px] bg-[#020F2E] border border-white/10 rounded-2xl p-2.5 sm:p-3 shadow-md text-white flex flex-col gap-2 font-sans">
                          <div className="flex justify-between items-center">
                            <span className="text-[8px] font-bold text-gray-400 uppercase tracking-wide">{message.cardData.title}</span>
                            <span className="bg-emerald-500/10 border border-emerald-500/30 rounded-full px-1.5 py-0.2 text-[7px] text-emerald-400 font-bold">Active</span>
                          </div>
                          <div className="text-xs sm:text-sm font-extrabold leading-none">{message.cardData.balance}</div>
                          <div className="border-t border-white/5 pt-1.5 flex justify-between items-center text-[7px] text-gray-400">
                            <span>Goals Tracked:</span>
                            <span className="font-bold text-[#C8E8F7]">{message.cardData.goals} Spaces</span>
                          </div>
                        </div>
                      )}

                      {/* Successful Transaction bubble */}
                      {message.type === "success" && (
                        <div className="w-[170px] sm:w-[195px] bg-emerald-50 border border-emerald-200 rounded-2xl p-2.5 shadow-md text-emerald-800 flex gap-2 items-start font-sans">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <div className="text-[9px] font-bold text-emerald-900 leading-tight">Contribution Confirmed</div>
                            <p className="text-[8px] leading-tight text-emerald-700 mt-0.5">{message.text}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Animated Typing Indicator bubble */}
                {isTyping && (
                  <div className="flex gap-1.5 items-center p-2 px-3.5 bg-white border border-gray-200/50 rounded-2xl w-fit shadow-sm self-start animate-bubble">
                    <div className="w-1 h-1 bg-gray-400 rounded-full dot-bounce" style={{ animationDelay: "0ms" }}></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full dot-bounce" style={{ animationDelay: "150ms" }}></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full dot-bounce" style={{ animationDelay: "300ms" }}></div>
                  </div>
                )}
              </div>

              {/* Mockup Message Input Footer */}
              <div className="border-t border-gray-200/50 pt-2 flex items-center gap-1.5 px-1 bg-[#F7F7F7] z-20">
                <div className="flex-1 bg-white border border-gray-200 rounded-full h-6 px-3 flex items-center text-[8px] sm:text-[9px] text-gray-400 font-medium">
                  Message Axoora AI...
                </div>
                <div className="h-6 w-6 rounded-full bg-[#0D95FE] flex items-center justify-center text-white shadow-sm shrink-0">
                  <Sparkles className="w-3 h-3 fill-white/20" />
                </div>
              </div>
            </div>
          </div>

          {/* Left Floating Card 1: Percent badge */}
          <div className="absolute left-[4.2%] bottom-[50.9%] sm:bottom-[57.3%] z-20 animate-float-slow">
            <div className="flex items-center gap-1 bg-white border border-[#E9E9EB] shadow-[0_4px_12px_rgba(0,0,0,0.06)] rounded-full px-2 sm:px-3 py-1.5 text-[8px] sm:text-[10px] font-extrabold text-[#0F0F0F] tracking-wide select-none">
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#0D95FE] flex items-center justify-center text-white text-[8px] sm:text-[10px] font-bold">↑</span>
              <span>347.23%</span>
            </div>
          </div>

          {/* Left Floating Card 2: Income Card */}
          <div className="absolute left-[6%] bottom-[11.1%] sm:bottom-[12.4%] z-20 -rotate-6 animate-float-medium">
            <div className="bg-white border border-[#E9E9EB] shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl sm:rounded-[20px] p-2 sm:p-4 flex flex-col gap-1 min-w-[92px] sm:min-w-[170px] select-none">
              <div className="text-[7px] sm:text-[10px] font-bold uppercase tracking-wider text-[#5B5B5B]">Total Income</div>
              <div className="text-xs sm:text-xl font-extrabold text-[#0F0F0F] leading-none">₦234.98K</div>
              <div className="flex items-center gap-0.5 text-[8px] sm:text-[10px] font-bold text-[#0D95FE] mt-0.5 leading-none">
                <span>↑</span>
                <span>234.45%</span>
              </div>
            </div>
          </div>

          {/* Right Floating Card 3: Income Card */}
          <div className="absolute right-[4%] bottom-[35.6%] sm:bottom-[40.1%] z-20 animate-float-slower">
            <div className="bg-white border border-[#E9E9EB] shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl sm:rounded-[20px] p-2 sm:p-4 flex flex-col gap-1 min-w-[92px] sm:min-w-[160px] select-none">
              <div className="text-[7px] sm:text-[10px] font-bold uppercase tracking-wider text-[#5B5B5B]">Total Income</div>
              <div className="text-xs sm:text-xl font-extrabold text-[#0F0F0F] leading-none">₦567.34K</div>
            </div>
          </div>

          {/* Right Floating Card 4: Avatars badge */}
          <div className="absolute right-[15.5%] bottom-[18.8%] sm:bottom-[21.2%] z-20 rotate-3 animate-float-slow">
            <div className="flex items-center gap-1.5 bg-white border border-[#E9E9EB] shadow-[0_4px_12px_rgba(0,0,0,0.06)] rounded-full px-2 sm:px-3.5 py-1.5 select-none">
              <div className="flex -space-x-1.5 sm:-space-x-2 overflow-hidden shrink-0">
                <div className="w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-full bg-blue-400 border border-white flex items-center justify-center text-[5px] sm:text-[8px] text-white font-bold leading-none">A</div>
                <div className="w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-full bg-emerald-400 border border-white flex items-center justify-center text-[5px] sm:text-[8px] text-white font-bold leading-none">T</div>
                <div className="w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-full bg-purple-400 border border-white flex items-center justify-center text-[5px] sm:text-[8px] text-white font-bold leading-none">O</div>
              </div>
              <span className="text-[8px] sm:text-[10px] font-extrabold text-[#0F0F0F]">💙 12k+</span>
            </div>
          </div>

          {/* Right Floating Card 5: Circular action button */}
          <div className="absolute right-[6.1%] bottom-[11.6%] sm:bottom-[13%] z-20 animate-float-medium">
            <div className="w-7 h-7 sm:w-11 sm:h-11 rounded-full bg-[#0D95FE] hover:bg-[#0D95FE]/90 shadow-[0_4px_14px_rgba(13,149,254,0.4)] flex items-center justify-center text-white cursor-pointer transition-all duration-300 hover:scale-105 select-none">
              <svg className="w-3.5 h-3.5 sm:w-5 sm:h-5 stroke-[2.8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="19" x2="12" y2="5"></line>
                <polyline points="5 12 12 5 19 12"></polyline>
              </svg>
            </div>
          </div>

        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end lg:hidden">
          {/* Dark Overlay backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Slide-out Menu Panel */}
          <div className="relative w-[75%] max-w-sm bg-white h-full flex flex-col pt-8 px-8 pb-12 shadow-2xl animate-in slide-in-from-right duration-300 border-l-4 border-[#0D95FE]">
            {/* Close button */}
            <div className="flex justify-end mb-12">
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 border border-gray-800 rounded-full text-gray-800 hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Links */}
            <ul className="flex flex-col gap-10 flex-1 mt-4">
              {navItems.map((item) => (
                <li key={item}>
                  {item === "About" ? (
                    <Link
                      to="/about"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-gray-800 font-sans text-[17px] font-normal"
                    >
                      {item}
                    </Link>
                  ) : item === "Contact Us" ? (
                    <Link
                      to="/contact"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-gray-800 font-sans text-[17px] font-normal"
                    >
                      {item}
                    </Link>
                  ) : (
                    <a
                      href={getNavHref(item)}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-gray-800 font-sans text-[17px] font-normal"
                    >
                      <span className={item === "How It Works" ? "border-b-2 border-[#0D95FE] pb-[6px]" : ""}>
                        {item}
                      </span>
                    </a>
                  )}
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="mt-auto">
              <Button
                asChild
                className="w-auto inline-flex h-[42px] rounded-full bg-[#0D95FE] px-7 hover:bg-[#0D95FE]/95 transition-all duration-300 font-medium text-white shadow-md text-[13px] items-center justify-center gap-1.5 border-0 tracking-wide"
              >
                <a href={getStoreUrl()} target="_blank" rel="noopener noreferrer">
                  <span>Try it now</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
