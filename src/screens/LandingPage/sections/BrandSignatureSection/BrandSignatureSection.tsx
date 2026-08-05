import { Link, useNavigate, useLocation } from "react-router-dom";
import { Separator } from "../../../../components/ui/separator";
import { ArrowUpRight } from "lucide-react";
import { socialLinks } from "../../../../lib/links";
import { SocialIcon } from "../../../../components/SocialIcon";

export const BrandSignatureSection = (): JSX.Element => {
  const navigate = useNavigate();
  const location = useLocation();
  const isSubpage = location.pathname !== "/";

  const handleLogoClick = () => {
    if (isSubpage) {
      navigate("/");
      setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  return (
    <footer className="relative w-full bg-white">
      <div className="mx-auto flex min-h-[614px] w-full max-w-[1440px] flex-col items-center px-6 pb-[101px] pt-[80px] md:px-8 md:pt-[163px] lg:px-12 xl:px-[120px]">
        <nav aria-label="Social links" className="w-full">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 md:gap-x-[57.45px] gap-y-4 md:gap-y-6">
            {socialLinks.map((link) => (
              <li key={link.label}>
                {link.href.startsWith("/") ? (
                  <Link
                    to={link.href}
                    className="inline-flex h-auto items-center gap-2.5 p-0 text-text-sec transition-colors hover:text-text-primary"
                  >
                    <SocialIcon label={link.label} className="h-6 w-6 text-current" />
                    <span className="[font-family:'Manrope',Helvetica] text-center text-[22px] font-medium leading-[33px] tracking-[0] whitespace-nowrap">
                      {link.label}
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 stroke-[2.5]" />
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-auto items-center gap-2.5 p-0 text-text-sec transition-colors hover:text-text-primary"
                  >
                    <SocialIcon label={link.label} className="h-6 w-6 text-current" />
                    <span className="[font-family:'Manrope',Helvetica] text-center text-[22px] font-medium leading-[33px] tracking-[0] whitespace-nowrap">
                      {link.label}
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 stroke-[2.5]" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-[45px] flex w-full justify-center">
          <button
            type="button"
            onClick={handleLogoClick}
            aria-label={isSubpage ? "Axoora home" : "Scroll to top"}
            className="bg-transparent border-0 p-0 cursor-pointer"
          >
            <img
              className="h-[120px] w-auto object-contain md:h-[150px]"
              alt="axoora logo"
              src="/logo-black.svg"
            />
          </button>
        </div>
        <div className="mt-[129px] w-full">
          <Separator className="h-0.5 w-full bg-grey-05" />
        </div>
        <div className="mt-[45px] flex w-full flex-col items-center justify-between gap-6 lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <p className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary">
              AXOORA FINANCIAL TECHNOLOGIES LIMITED
            </p>
            <span
              aria-hidden="true"
              className="h-4 w-4 rounded-lg bg-text-sec"
            />
            <p className="whitespace-nowrap [font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary">
              All rights reserved
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:justify-end">
            <Link
              to="/privacy"
              className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary hover:text-text-sec hover:underline"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#5b5b5b] opacity-40" />
            <Link
              to="/terms"
              className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary hover:text-text-sec hover:underline"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
