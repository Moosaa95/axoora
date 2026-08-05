import { Link } from "react-router-dom";
import { Card, CardContent } from "../../../../components/ui/card";
import { APP_STORE_URL, PLAY_STORE_URL } from "../../../../lib/links";

const ctaContent = {
  title: "Ready to Manage Your Money Effectively?",
  description:
    "Join thousands of users managing their money smarter and faster.",
  patternSrc: "/ready-bg.svg",
  storesSrc: "/frame-1000002219.svg",
};

const glowItems = [
  {
    key: "left-glow",
    className:
      "absolute left-[5%] top-[72%] h-[217px] w-[217px] -translate-y-1/2 rounded-full bg-[linear-gradient(180deg,rgba(13,149,254,1)_0%,rgba(7,95,190,1)_100%)] opacity-50 blur-[200px]",
  },
  {
    key: "right-glow",
    className:
      "absolute right-[6%] top-[16%] h-[217px] w-[217px] -translate-y-1/2 rounded-full bg-[linear-gradient(180deg,rgba(13,149,254,1)_0%,rgba(7,95,190,1)_100%)] opacity-50 blur-[200px]",
  },
];

const StoreLink = ({
  href,
  alt,
  src,
}: {
  href: string;
  alt: string;
  src: string;
}): JSX.Element => {
  const className = "transition-transform hover:scale-[1.03] active:scale-95";
  const image = (
    <img
      className="h-[60px] sm:h-[72px] lg:h-[80px] w-auto object-contain"
      alt={alt}
      src={src}
    />
  );

  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {image}
      </Link>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {image}
    </a>
  );
};

export const AppDownloadCTASection = (): JSX.Element => {
  return (
    <section
      id="download"
      className="relative w-full scroll-mt-28 overflow-hidden bg-x-171717 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="absolute inset-0 overflow-hidden">
        {glowItems.map((glow) => (
          <div key={glow.key} className={glow.className} />
        ))}
        <img
          className="absolute left-1/2 top-1/2 w-full max-w-[1247px] -translate-x-1/2 -translate-y-[28%] object-cover opacity-90 max-sm:hidden"
          alt="Background pattern"
          src={ctaContent.patternSrc}
        />
      </div>
      <div className="relative mx-auto flex max-w-[764px] justify-center">
        <Card className="w-full border-0 bg-transparent shadow-none">
          <CardContent className="flex flex-col items-center gap-[59px] px-0 py-0 text-center">
            <header className="flex w-full flex-col items-center gap-4">
              <h2 className="max-w-[574px] [font-family:'Satoshi-Bold',Helvetica] text-2xl font-bold tracking-[0] text-white sm:text-3xl md:text-4xl lg:text-5xl lg:leading-[59.5px]">
                {ctaContent.title}
              </h2>
              <p className="w-full max-w-72 [font-family:'Manrope',Helvetica] text-base font-normal tracking-[0] text-[#ffffffcc]">
                {ctaContent.description}
              </p>
            </header>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-2">
              <StoreLink
                href={APP_STORE_URL}
                alt="Download on the App Store"
                src="/appstore.png"
              />
              <StoreLink
                href={PLAY_STORE_URL}
                alt="Get it on Google Play"
                src="/playstore.png"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
