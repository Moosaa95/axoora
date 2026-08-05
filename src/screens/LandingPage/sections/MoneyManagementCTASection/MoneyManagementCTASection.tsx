import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../../../../components/ui/accordion';
import { Button } from '../../../../components/ui/button';
import { WHATSAPP_URL } from '../../../../lib/links';

const faqItems = [
  {
    id: "item-1",
    question: "What is AXOORA AI?",
    answer:
      "AXOORA AI is your intelligent, AI-powered financial assistant that makes money management simple and affordable. You can chat naturally to send instant transfers, pay bills, track expenses, save smarter, access solar financing, get a global eSIM, or join group savings (Pay Circles)—all with transparent, competitive fees.",
  },
  {
    id: "item-2",
    question: "Is AXOORA AI safe and secure?",
    answer:
      "Yes, AXOORA AI is highly secure. We protect your data and funds using bank-grade encryption on every transaction, biometric authentication (Face ID/fingerprint), and real-time AI-powered fraud detection. All banking services are provided in partnership with Rubies Microfinance Bank Limited, a CBN-licensed and NDIC-insured institution.",
  },
  {
    id: "item-3",
    question: "How do I save with AXOORA?",
    answer:
      "Our AI assistant makes saving easy with personalized insights, automations (like round-ups and scheduled transfers), goal suggestions, and lock options (time-based or amount-goal) to help you secure funds for milestones. For groups, you can create or join Pay Circles to save and track contributions transparently with friends, family, or colleagues.",
  },
  {
    id: "item-4",
    question: "Can I pay my bills on AXOORA?",
    answer:
      "Yes! You can pay all your bills instantly via chat commands or the bills menu. We support airtime and data top-ups (MTN, Airtel, Glo, 9mobile), electricity tokens (IKEDC, EKEDC, etc.), cable TV subscriptions (DSTV, GOTV, StarTimes), and other services with full transparency and no hidden fees.",
  },
  {
    id: "item-5",
    question: "What are the transaction limits?",
    answer:
      "Limits are tier-based depending on your KYC level:\n• Tier 1 (Basic): Daily limit of ₦50,000\n• Tier 2 (Standard — BVN and NIN verified): Daily limit of ₦200,000\n• Tier 3 (Full KYC — including address verification): Daily limit of ₦5,000,000\nYou can upgrade your tier in the app by submitting your government-issued ID, BVN, and proof of address. Tier 3 customers may also request a higher single transfer limit by completing an in-app verification process.",
  },
  {
    id: "item-6",
    question: "How do automations work?",
    answer:
      'You can schedule recurring transfers, automated bill payments, or set up round-up savings. Simply choose your frequency, amount, and source account in the app or chat "Set up automation." You\'ll receive pre-execution notifications and can edit or pause any automation at any time.',
  },
  {
    id: "item-7",
    question: "What currencies can I use?",
    answer:
      "AXOORA AI primarily supports Nigerian Naira (₦) for local transfers, bills, and wallets. For international travel, our built-in global eSIM feature allows you to buy high-speed travel data plans for over 190 countries using your Naira balance.",
  },
  {
    id: "item-8",
    question: "Are there any hidden fees?",
    answer:
      "No, we believe in complete transparency. All transaction costs, transfer fees, applicable stamp duty, and bill payment charges are clearly displayed upfront before you confirm any payment, so you always know exactly what will be debited.",
  },
  {
    id: "item-9",
    question: "Can I use AXOORA for business?",
    answer:
      "Yes! You can apply to become an approved AXOORA Merchant directly in the app or by emailing support@axoora.ai. Once verified, you can accept secure payments from customers via @username or QR scan, and access a dedicated admin dashboard to manage sales, payouts, and analytics.",
  },
  {
    id: "item-10",
    question: "How do I get started?",
    answer:
      "Download the AXOORA AI app on iOS or Android, sign up with your phone number or email, and get your dedicated account number instantly. From there, you can start using all standard app features or chatting with the AI. To unlock higher transaction limits, complete identity verification (BVN, NIN, and proof of address) at your convenience.",
  },
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export const MoneyManagementCTASection = (): JSX.Element => {
  return (
    <section
      id="faq"
      className="relative w-full scroll-mt-28 overflow-hidden bg-[#dff0ff]/90 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <div className="pointer-events-none absolute right-[-34px] top-[-9px] h-[163px] w-[145px] rotate-90 rounded-[11.24px_11.24px_562.07px_11.24px] bg-black" />
      <div className="mx-auto flex w-full max-w-[1000px] flex-col items-center">
        <Button
          type="button"
          variant="secondary"
          className="h-auto rounded-[50px] bg-white px-[31px] py-3.5 hover:bg-white">
          <span className="[font-family:'Satoshi-Bold',Helvetica] text-[13.2px] font-bold leading-[14.4px] tracking-[-0.40px] text-text-primary">
            FAQ
          </span>
        </Button>
        <header className="mt-8 flex flex-col items-center text-center">
          <h2 className="[font-family:'Satoshi-Bold',Helvetica] text-[24px] font-bold leading-[32px] tracking-[-1.2px] text-text-primary sm:text-[32px] sm:leading-[40px] lg:text-[40px] lg:leading-[50px]">
            Frequently Asked Questions
          </h2>
          <p
            id="support"
            className="mt-4 flex scroll-mt-28 flex-wrap items-center justify-center text-center [font-family:'Satoshi-Medium',Helvetica] text-base font-normal leading-6 tracking-[0] text-text-sec">
            <span className="font-medium text-[#5b5b5b]">
              Can&apos;t find what you&apos;re looking for?{" "}
            </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-[#0f0f0f] hover:underline">
              Chat with us
            </a>
            <span className="font-medium text-[#5b5b5b]">.</span>
          </p>
        </header>
        <Accordion
          type="single"
          collapsible
          className="mt-12 flex w-full flex-col gap-6">
          {faqItems.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className="overflow-hidden rounded-[26px] border-0 bg-bg px-[22px] sm:px-[34px] [&[data-state=open]]:shadow-none">
              <AccordionTrigger className="min-h-20 py-[25px] text-left hover:no-underline [&>svg]:h-[18px] [&>svg]:w-[18px] [&>svg]:shrink-0 [&>svg]:text-text-primary">
                <span className="[font-family:'Satoshi-Medium',Helvetica] text-base sm:text-xl font-medium leading-[24px] sm:leading-[30px] tracking-[0] text-text-primary">
                  {item.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6 pt-0 [font-family:'Satoshi-Medium',Helvetica] text-base leading-6 text-text-sec whitespace-pre-line">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
