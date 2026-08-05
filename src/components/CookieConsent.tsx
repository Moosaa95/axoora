import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const STORAGE_KEY = "axoora_cookie_consent";

export const CookieConsent = (): JSX.Element | null => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      const timer = setTimeout(() => setVisible(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const respond = (value: "accepted" | "declined") => {
    window.localStorage.setItem(STORAGE_KEY, value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[200] flex justify-center px-4 pb-4 sm:px-6 sm:pb-6 animate-fade-up"
    >
      <div className="flex w-full max-w-[720px] flex-col items-center gap-4 rounded-[20px] border border-white/10 bg-[#020F2E] p-5 shadow-2xl sm:flex-row sm:gap-6 sm:p-6">
        <p className="text-center text-sm font-medium leading-relaxed text-[#c8d3e0] font-sans sm:text-left">
          We use cookies to improve your experience and understand how AXOORA
          is used, in line with our{" "}
          <Link to="/privacy" className="font-bold text-white hover:underline">
            Privacy Policy
          </Link>
          . You can accept or decline non-essential cookies at any time.
        </p>
        <div className="flex w-full shrink-0 items-center justify-center gap-3 sm:w-auto">
          <button
            type="button"
            onClick={() => respond("declined")}
            className="h-[40px] rounded-full border border-white/15 px-5 text-sm font-bold text-white transition-colors hover:bg-white/10 font-sans"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => respond("accepted")}
            className="h-[40px] rounded-full bg-[#0D95FE] px-5 text-sm font-bold text-white transition-colors hover:bg-[#0D95FE]/90 font-sans"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};
