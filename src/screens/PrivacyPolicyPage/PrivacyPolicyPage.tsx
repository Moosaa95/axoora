import { useState } from 'react';

import {
  ArrowUpRight,
  CheckCircle,
  FileText,
  Menu,
  Shield,
  X,
} from 'lucide-react';
import {
  Link,
  useNavigate,
} from 'react-router-dom';

import { Button } from '../../components/ui/button';
import { getStoreUrl, socialLinks } from '../../lib/links';

const navItems = ["How It Works", "About", "FAQ", "Contact Us"];

export const PrivacyPolicyPage = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <main className="w-full bg-[#f9fafc] min-h-screen">
      {/* ── NAVBAR ─────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-[#f9fafc] py-6 sm:py-8 lg:py-10">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{
            backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px)`,
            backgroundSize: "48px 100%",
          }}
        />
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col px-4 sm:px-6 lg:px-12">
          <header className="w-full">
            <nav className="flex h-[68px] w-full items-center justify-between gap-6 rounded-full bg-[#020F2E] pl-8 pr-3 shadow-xl max-w-[1200px] mx-auto border border-white/5">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => {
                    navigate("/");
                    setTimeout(
                      () => window.scrollTo({ top: 0, behavior: "smooth" }),
                      50,
                    );
                  }}
                  aria-label="Axoora home"
                  className="bg-transparent border-0 p-0 cursor-pointer">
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
                    <Link
                      to={
                        item === "About"
                          ? "/about"
                          : item === "Contact Us"
                            ? "/contact"
                            : item === "How It Works"
                              ? "/#how-it-works"
                              : `/#${item.toLowerCase().replace(/\s+/g, "-")}`
                      }
                      className="text-[13.5px] font-normal tracking-[0.1px] text-gray-300 transition-colors hover:text-white font-sans">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 lg:gap-3">
                <Button
                  asChild
                  className="flex h-[36px] lg:h-[44px] shrink-0 rounded-full bg-[#0D95FE] px-4 lg:px-6 hover:bg-[#0D95FE]/95 transition-all duration-300 font-bold text-white shadow-md text-[12px] lg:text-[13px] items-center gap-1.5 border-0 tracking-wide">
                  <a href={getStoreUrl()} target="_blank" rel="noopener noreferrer">
                    <span>Try it now</span>
                    <ArrowUpRight className="h-4 w-4 lg:h-4.5 lg:w-4.5 stroke-[2.8]" />
                  </a>
                </Button>
                <button
                  type="button"
                  className="flex lg:hidden items-center justify-center p-1.5 text-white hover:bg-white/10 rounded-full transition-colors"
                  onClick={() => setIsMobileMenuOpen(true)}>
                  <Menu className="w-6 h-6" />
                </button>
              </div>
            </nav>
          </header>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[100] flex justify-end lg:hidden">
            <div
              className="absolute inset-0 bg-black/50 transition-opacity"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div className="relative w-[75%] max-w-sm bg-white h-full flex flex-col pt-8 px-8 pb-12 shadow-2xl animate-in slide-in-from-right duration-300 border-l-4 border-[#0D95FE]">
              <div className="flex justify-end mb-12">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 border border-gray-800 rounded-full text-gray-800 hover:bg-gray-100 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ul className="flex flex-col gap-10 flex-1 mt-4">
                {navItems.map((item) => (
                  <li key={item}>
                    <Link
                      to={
                        item === "About"
                          ? "/about"
                          : item === "Contact Us"
                            ? "/contact"
                            : `/#${item.toLowerCase().replace(/\s+/g, "-")}`
                      }
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-gray-800 font-sans text-[17px] font-normal">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <Button
                  asChild
                  className="w-auto inline-flex h-[42px] rounded-full bg-[#0D95FE] px-7 hover:bg-[#0D95FE]/95 font-medium text-white shadow-md text-[13px] items-center justify-center gap-1.5 border-0">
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

      {/* ── HEADER TITLE ─────────────────────────────── */}
      <section className="w-full bg-[#f9fafc] pt-4 pb-12 sm:pb-16 lg:pb-20">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col lg:flex-row lg:items-end lg:justify-between px-4 sm:px-6 lg:px-12 gap-4">
          <div className="flex flex-col items-start gap-4">
            <span className="inline-flex items-center rounded-full bg-[#c8e8f7] px-5 py-2 text-[11px] font-extrabold uppercase tracking-widest text-[#006699] font-sans">
              Legal
            </span>
            <h1 className="text-[38px] sm:text-[48px] lg:text-[58px] font-bold tracking-tight text-[#0F0F0F] leading-[1.1] font-sans">
              Privacy Policy
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#5b5b5b] font-medium lg:max-w-[320px] lg:text-right leading-relaxed font-sans pb-1">
            Last Updated: June 3, 2026. Designed for compliant distribution on
            Apple App Store & Google Play.
          </p>
        </div>
      </section>

      {/* ── PRIVACY CONTENT SECTION ─────────────────── */}
      <section className="w-full bg-[#f9fafc] pb-24 sm:pb-28 lg:pb-36">
        <div className="mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12 w-full max-w-[1200px] px-4 sm:px-6 lg:px-12">
          {/* Quick Summary Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-white rounded-[24px] border border-[#e5e7eb]/40 p-6 shadow-md sticky top-6">
              <h3 className="text-base font-bold text-[#0f0f0f] mb-4 font-sans flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#0D95FE]" /> Privacy Highlights
              </h3>
              <ul className="space-y-4 text-xs text-[#5b5b5b] font-sans leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Bank-Grade Security:</strong> TLS/SSL and AES-256
                    encryption protects your data.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>No Data Selling:</strong> We never sell your
                    personal information or transaction histories.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Full Control:</strong> Exercise your rights under
                    the NDPA by contacting our DPO.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>AI Confidentiality:</strong> Conversational data is
                    encrypted and anonymised after 24 months.
                  </span>
                </li>
              </ul>
              <div className="h-px bg-gray-100 my-6" />
              <Link
                to="/terms"
                className="text-xs font-bold text-[#0D95FE] hover:underline flex items-center gap-1">
                <FileText className="w-4 h-4" /> View Terms of Service
              </Link>
            </div>
          </div>

          {/* Main Legal Content */}
          <div className="lg:col-span-3 bg-white rounded-[28px] shadow-xl border border-[#e5e7eb]/40 p-8 sm:p-12 font-sans text-sm sm:text-base text-[#4b5563] leading-relaxed space-y-10">
            {/* PART 1 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 1: ABOUT THIS POLICY
              </h2>
              <p>
                Axoora Financial Technologies Limited (&ldquo;Axoora&rdquo;,
                &ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is a
                digital microfinance financial technology company incorporated
                under the laws of the Federal Republic of Nigeria. We deliver
                accessible, technology-driven microfinance services, including
                savings, micro-loans, and digital payments, through a strategic
                partnership with Rubies Microfinance Bank Limited, a
                Microfinance Bank duly licensed by the Central Bank of Nigeria
                (&ldquo;CBN&rdquo;) and insured by the Nigeria Deposit Insurance
                Corporation (&ldquo;Rubies MFB&rdquo; or our &ldquo;MFB
                Partner&rdquo;). We are committed to embedding data protection
                into every aspect of our operations from inception.
              </p>
              <p>
                This Data Protection and Privacy Policy (&ldquo;Policy&rdquo;)
                describes how we collect, store, use, share, and safeguard your
                personal data when you interact with our mobile application,
                website, or any other communication channel through which you
                engage with us. The Policy applies to all individuals whose
                personal data we process, including current and prospective
                customers, loan applicants, mobile application users, website
                visitors, and any other persons who provide personal data to us.
              </p>
              <p>
                This Policy is binding on all Axoora personnel including
                directors, employees, contractors, and third-party agents and on
                all data processing activities carried out on our behalf. It has
                been developed in compliance with the Nigeria Data Protection
                Act 2023 (&ldquo;NDPA&rdquo;), subsidiary legislation issued by
                the Nigeria Data Protection Commission (&ldquo;NDPC&rdquo;), and
                the CBN Consumer Protection Regulations 2019 on data protection
                and privacy.
              </p>
            </section>

            {/* PART 2 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 2: DEFINITIONS
              </h2>
              <p>
                The following terms used throughout this Policy carry the
                meanings set out below:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 pr-4 font-bold text-[#0f0f0f]">
                        Term
                      </th>
                      <th className="text-left py-3 font-bold text-[#0f0f0f]">
                        Definition
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-[#4b5563]">
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                        Personal Data
                      </td>
                      <td className="py-3">
                        Any information relating to an identified or
                        identifiable individual. An identifiable individual is
                        one who can be recognised, directly or indirectly, by
                        reference to a name, identification number, location
                        data, an online identifier, or one or more factors
                        specific to the physical, physiological, genetic,
                        psychological, cultural, social, or economic identity
                        of that individual.
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                        Sensitive Personal Data
                      </td>
                      <td className="py-3">
                        Personal data revealing racial or ethnic origin,
                        religious or philosophical beliefs, political opinions,
                        trade union membership, genetic data, biometric data
                        processed for identification purposes, data concerning
                        health, or data concerning an individual&apos;s sex
                        life or sexual orientation.
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                        Data Subject
                      </td>
                      <td className="py-3">
                        An identified or identifiable individual to whom
                        personal data relates. In the context of this Policy,
                        this typically refers to you our customer or
                        prospective customer.
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                        Data Controller
                      </td>
                      <td className="py-3">
                        A person who, alone or jointly with others, determines
                        the purposes and means of processing personal data.
                        Axoora acts as a Data Controller in respect of the
                        personal data collected through our services.
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                        Data Processor
                      </td>
                      <td className="py-3">
                        A person who processes personal data on behalf of a
                        Data Controller, other than an employee of the Data
                        Controller.
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                        Processing
                      </td>
                      <td className="py-3">
                        Any operation or set of operations performed on
                        personal data, whether by automated means or otherwise,
                        including collection, recording, organisation,
                        structuring, storage, adaptation, alteration,
                        retrieval, consultation, use, disclosure by
                        transmission, dissemination, alignment, combination,
                        restriction, erasure, or destruction.
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                        Consent
                      </td>
                      <td className="py-3">
                        Any freely given, specific, informed, and unambiguous
                        indication of a Data Subject&apos;s wishes by which
                        the Data Subject, through a statement or a clear
                        affirmative action, signifies agreement to the
                        processing of personal data relating to him or her.
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                        Personal Data Breach
                      </td>
                      <td className="py-3">
                        A breach of security leading to the accidental or
                        unlawful destruction, loss, alteration, unauthorised
                        disclosure of, or access to, personal data transmitted,
                        stored, or otherwise processed.
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                        NDPC
                      </td>
                      <td className="py-3">
                        The Nigeria Data Protection Commission, established
                        under the NDPA as the independent regulatory authority
                        responsible for overseeing data protection compliance
                        in Nigeria.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                        DPO
                      </td>
                      <td className="py-3">
                        Data Protection Officer, the individual designated by
                        Axoora in accordance with Section 32 of the NDPA to
                        oversee our data protection strategy and ensure
                        compliance with applicable data protection
                        requirements.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* PART 3 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 3: DATA PROTECTION PRINCIPLES
              </h2>
              <p>
                We adhere to the six core data protection principles established
                by the NDPA. In all our processing activities, we ensure that
                personal data is:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>
                    Processed lawfully, fairly, and in a transparent manner
                  </strong>{" "}
                  &mdash; we maintain clear legal grounds for every processing
                  activity and communicate openly with you about how your data
                  is handled.
                </li>
                <li>
                  <strong>
                    Collected for specified, explicit, and legitimate purposes
                  </strong>{" "}
                  &mdash; we only gather personal data for clearly defined
                  objectives and do not further process it in ways that conflict
                  with those objectives.
                </li>
                <li>
                  <strong>
                    Adequate, relevant, and limited to what is necessary
                  </strong>{" "}
                  &mdash; we collect only the minimum personal data required for
                  each stated purpose and avoid gathering information that is
                  excessive or disproportionate.
                </li>
                <li>
                  <strong>
                    Accurate and, where necessary, kept up to date
                  </strong>{" "}
                  &mdash; we take reasonable steps to ensure that inaccurate data
                  is corrected or deleted promptly, and we provide you with
                  mechanisms to update your information.
                </li>
                <li>
                  <strong>
                    Kept in identifiable form for no longer than necessary
                  </strong>{" "}
                  &mdash; once your personal data is no longer required for the
                  purpose for which it was collected, we either delete it or
                  render it anonymous in accordance with our retention schedule
                  set out in Part 11 of this Policy.
                </li>
                <li>
                  <strong>Processed with appropriate security</strong> &mdash;
                  we implement suitable technical and organisational measures to
                  protect personal data from unauthorised or unlawful processing
                  and from accidental loss, destruction, or damage, as further
                  detailed in Part 9 of this Policy.
                </li>
              </ul>
            </section>

            {/* PART 4 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 4: LAWFUL BASIS FOR PROCESSING
              </h2>
              <p>
                The NDPA sets out six lawful bases on which personal data may
                be processed: consent, contractual necessity, legal obligation,
                vital interests, public interest, and legitimate interests. The
                table below maps each of our key processing activities to the
                applicable lawful basis:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 pr-4 font-bold text-[#0f0f0f]">
                        Processing Activity
                      </th>
                      <th className="text-left py-3 font-bold text-[#0f0f0f]">
                        Lawful Basis
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-[#4b5563]">
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">
                        Account opening, identity verification, and Know Your
                        Customer (KYC) checks
                      </td>
                      <td className="py-3">
                        Necessary for the performance of a contract to which you
                        are a party; Compliance with a legal obligation.
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">
                        Loan application processing, credit assessment, and
                        disbursement
                      </td>
                      <td className="py-3">
                        Necessary for the performance of a contract; Legitimate
                        interests (responsible lending and portfolio management)
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">
                        Transaction processing, account management, and payment
                        facilitation
                      </td>
                      <td className="py-3">
                        Necessary for the performance of a contract to which you
                        are a party
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">
                        Customer support and complaint resolution
                      </td>
                      <td className="py-3">
                        Necessary for the performance of a contract; Legitimate
                        interests (service quality and customer satisfaction)
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">
                        Anti-money laundering (AML), combating the financing of
                        terrorism (CFT), and suspicious transaction reporting
                      </td>
                      <td className="py-3">
                        Compliance with a legal obligation (Money Laundering
                        (Prevention and Prohibition) Act 2022, CBN AML/CFT
                        regulations)
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">
                        Sending promotional offers, product updates, and service
                        notifications
                      </td>
                      <td className="py-3">
                        Consent (which you may withdraw at any time)
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">
                        Regulatory reporting to the CBN, NFIU, and other
                        competent authorities
                      </td>
                      <td className="py-3">
                        Compliance with a legal obligation
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                We rely on the lawful bases outlined above, consent,
                contractual necessity, legal obligation, vital interests,
                public interest, and legitimate interests depending on the
                specific nature and context of the processing activity. Where
                we rely on consent, you may withdraw it at any time by
                contacting us using the details provided in Part 18 of this
                Policy, without affecting the lawfulness of processing carried
                out before such withdrawal.
              </p>
            </section>

            {/* PART 5 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 5: WHAT PERSONAL DATA WE COLLECT
              </h2>
              <p>
                In the course of providing our microfinance services, we
                collect the following categories of personal data:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong>a. Identity and KYC Data:</strong> full name, date of
                  birth, gender, photograph, Bank Verification Number (BVN),
                  National Identification Number (NIN), and other
                  government-issued identification details required for
                  customer verification.
                </li>
                <li>
                  <strong>b. Contact Data:</strong> residential address, email
                  address, telephone number, and any alternative contact
                  details you provide.
                </li>
                <li>
                  <strong>c. Financial Data:</strong> bank account details,
                  transaction history, loan records, repayment schedules,
                  income information, and credit bureau reports obtained with
                  your consent or as permitted by law.
                </li>
                <li>
                  <strong>d. Device and Usage Data:</strong> device type,
                  operating system, unique device identifiers, IP address,
                  browser type, session duration, and details of how you
                  interact with our mobile application.
                </li>
                <li>
                  <strong>e. Location Data:</strong> approximate geographic
                  location derived from your device when you use our mobile
                  application, collected to support location-relevant services
                  and comply with regulatory requirements.
                </li>
                <li>
                  <strong>f. Conversational AI Data:</strong> text or voice
                  instructions you provide to our in-app AI assistant when
                  initiating transactions, querying your balance, or
                  interacting with the Services. Conversational inputs are
                  encrypted in transit and at rest. We process this data solely
                  to execute your requested actions and to improve the accuracy
                  and safety of the AI assistant. Conversational data is not
                  used to train third-party AI models. We retain conversational
                  data for a period not exceeding twenty four (24) months from
                  the date of the interaction, after which it is anonymised or
                  deleted.
                </li>
                <li>
                  <strong>g. Biometric Authentication Data:</strong> where you
                  enable biometric login (such as fingerprint or facial
                  recognition) on your device, the biometric authentication is
                  processed locally on your device using your device&apos;s
                  native security framework (such as Apple FaceID/TouchID or
                  Android BiometricPrompt). Axoora does not collect,
                  transmit, store, or have access to your biometric data. We
                  receive only a confirmation of successful or unsuccessful
                  authentication from your device.
                </li>
              </ul>
            </section>

            {/* PART 6 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 6: HOW WE USE YOUR DATA
              </h2>
              <p>
                We process your personal data for the following purposes:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong>a. Delivering microfinance services:</strong> opening
                  and maintaining your account, processing savings deposits,
                  disbursing and servicing micro-loans, and facilitating
                  digital payment transactions.
                </li>
                <li>
                  <strong>b. KYC and customer due diligence:</strong> verifying
                  your identity and conducting background checks to satisfy
                  regulatory requirements under the CBN and the Money
                  Laundering (Prevention and Prohibition) Act 2022.
                </li>
                <li>
                  <strong>c. Credit assessment:</strong> evaluating your
                  creditworthiness by analysing financial data, transaction
                  patterns, and, where applicable, credit bureau information,
                  to make responsible lending decisions.
                </li>
                <li>
                  <strong>d. Transaction processing:</strong> executing,
                  recording, and reconciling financial transactions on your
                  account in a timely and accurate manner.
                </li>
                <li>
                  <strong>e. Fraud prevention and security:</strong> monitoring
                  account activity to detect, prevent, and investigate
                  unauthorised transactions, fraud, and other financial crimes.
                </li>
                <li>
                  <strong>f. Regulatory reporting:</strong> submitting mandatory
                  reports and returns to the CBN, the Nigerian Financial
                  Intelligence Unit (NFIU), the Nigeria Deposit Insurance
                  Corporation (NDIC), and other competent authorities as
                  required by law.
                </li>
                <li>
                  <strong>g. Service improvement:</strong> analysing aggregated
                  and anonymised usage patterns to enhance the functionality,
                  performance, and user experience of our mobile application
                  and services.
                </li>
                <li>
                  <strong>h. Communication:</strong> sending you service-related
                  notifications, account alerts, and, where you have consented,
                  promotional materials about our products and offerings.
                </li>
                <li>
                  <strong>i. AI assistant operation:</strong> processing your
                  text or voice instructions through our conversational AI
                  assistant to execute financial actions on your behalf, and
                  using anonymised interaction data to improve the accuracy and
                  reliability of the assistant.
                </li>
                <li>
                  <strong>j. Pay Circles facilitation:</strong> where you
                  participate in group savings or contribution circles through
                  the App, processing your name, contribution amounts, and
                  payment schedule to facilitate the operation of the circle.
                  Your name and contribution status may be visible to other
                  members of the same Pay Circle as necessary for the
                  functioning of the group arrangement.
                </li>
              </ul>
            </section>

            {/* PART 7 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 7: DATA SHARING
              </h2>
              <p>
                We may share your personal data with the following categories
                of recipients, solely to the extent necessary for the purposes
                outlined in this Policy or as required by law:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong>a. Rubies Microfinance Bank Limited</strong> (our MFB
                  Partner) which holds the requisite CBN licence under which
                  microfinance services are provided to you, and which requires
                  access to your data to fulfil its regulatory, operational, and
                  reporting obligations as a licensed deposit-taking
                  institution.
                </li>
                <li>
                  <strong>
                    b. Payment processors and financial infrastructure
                    providers
                  </strong>{" "}
                  including payment gateway operators and switching companies
                  that facilitate the execution and settlement of your
                  transactions.
                </li>
                <li>
                  <strong>c. Credit bureaux</strong> licensed credit reporting
                  agencies to whom we report credit information and from whom
                  we obtain credit reports, in accordance with CBN guidelines
                  and with your consent where required.
                </li>
                <li>
                  <strong>d. Regulatory and supervisory authorities</strong>{" "}
                  including the CBN, the NFIU, the Nigeria Deposit Insurance
                  Corporation (NDIC), and any other competent authority to whom
                  disclosure is required or permitted by law.
                </li>
                <li>
                  <strong>e. Identity verification providers</strong>,
                  third-party services that assist us in verifying your identity
                  through BVN validation, NIN verification, or other
                  government-backed identity databases during the customer
                  onboarding process.
                </li>
                <li>
                  <strong>f. Telecommunications and eSIM providers:</strong>{" "}
                  where you purchase international eSIM data plans through the
                  App, limited personal data (such as your name and device
                  identifier) may be shared with third-party carrier networks
                  for the purpose of activating and provisioning your eSIM
                  plan. Such sharing may involve a cross-border transfer of
                  personal data, which is conducted in accordance with Part 12
                  of this Policy.
                </li>
                <li>
                  <strong>g. Professional advisers</strong> including legal
                  counsel, auditors, and consultants who provide services to
                  Axoora and are bound by professional duties of
                  confidentiality.
                </li>
              </ul>
            </section>

            {/* PART 8 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 8: YOUR RIGHTS
              </h2>
              <p>
                The NDPA grants you a number of rights in relation to your
                personal data. We have established internal procedures to
                ensure that requests to exercise these rights are handled
                without undue delay. You may exercise any of the following
                rights by contacting our Data Protection Officer using the
                details set out in Part 13 of this Policy:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong>a. Right of Access:</strong> You are entitled to
                  request confirmation as to whether we process your personal
                  data and, where we do, to obtain a copy of such data together
                  with information about the purposes of processing, the
                  categories of data concerned, and any recipients to whom the
                  data has been disclosed.
                </li>
                <li>
                  <strong>b. Right to Rectification:</strong> Where your
                  personal data held by us is inaccurate or incomplete, you
                  have the right to request that we correct or supplement it
                  without undue delay.
                </li>
                <li>
                  <strong>c. Right to Erasure:</strong> You may request that we
                  delete your personal data where it is no longer necessary for
                  the purpose for which it was collected, where you withdraw
                  your consent, or where no overriding legal ground for
                  continued processing exists. Please note that certain data
                  may be retained where required by law.
                </li>
                <li>
                  <strong>d. Right to Restriction of Processing:</strong> You
                  may ask us to restrict the processing of your personal data
                  in certain circumstances, for example while we verify the
                  accuracy of data you have contested.
                </li>
                <li>
                  <strong>e. Right to Object:</strong> You may object to the
                  processing of your personal data where it is carried out on
                  the basis of our legitimate interests or for direct marketing
                  purposes. Upon receipt of such objection, we will cease the
                  relevant processing unless we demonstrate compelling
                  legitimate grounds.
                </li>
                <li>
                  <strong>f. Right to Data Portability:</strong> You have the
                  right to receive your personal data in a structured,
                  commonly used, and machine-readable format and to request that
                  we transmit it directly to another data controller where
                  technically feasible.
                </li>
                <li>
                  <strong>
                    g. Right Relating to Automated Decision-Making:
                  </strong>{" "}
                  Where we make decisions about you based solely on automated
                  processing, including profiling, which produce legal effects
                  or similarly significant effects, you have the right to be
                  informed, to obtain an explanation of the decision, and to
                  challenge or request human review of the outcome.
                </li>
                <li>
                  <strong>h. Right to Withdraw Consent:</strong> Where
                  processing is based on your consent, you may withdraw that
                  consent at any time. Withdrawal does not affect the
                  lawfulness of processing carried out prior to the withdrawal.
                </li>
                <li>
                  <strong>i. Right to Lodge a Complaint:</strong> If you
                  believe that your data protection rights have been infringed,
                  you have the right to lodge a complaint with the NDPC.
                  Contact details for the NDPC are available on its official
                  website.
                </li>
              </ul>
              <p>
                We will respond to any rights request within a reasonable
                timeframe and in any event within the period prescribed by the
                NDPA. Where a request is complex or numerous requests are
                received, we will inform you of any extension and the reasons
                for it.
              </p>
            </section>

            {/* PART 9 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 9: DATA SECURITY
              </h2>
              <p>
                In accordance with Section 39 of the NDPA, we implement
                appropriate technical and organisational measures to protect
                your personal data against unauthorised access, accidental
                loss, destruction, or alteration. Given our scale as an
                early-stage digital startup, we have adopted the following
                security measures:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong>a. Encryption:</strong> all personal data transmitted
                  between your device and our servers is protected using
                  industry-standard encryption protocols (TLS/SSL), and
                  sensitive data at rest is encrypted within our databases.
                </li>
                <li>
                  <strong>b. Access Controls:</strong> access to personal data
                  is restricted to authorised personnel on a strict
                  need-to-know basis, enforced through role-based access
                  controls and multi-factor authentication.
                </li>
                <li>
                  <strong>c. Secure Cloud Infrastructure:</strong> our systems
                  are hosted on reputable cloud platforms that maintain
                  internationally recognised security certifications, with
                  regular vulnerability assessments and penetration testing
                  conducted on our applications.
                </li>
                <li>
                  <strong>d. Staff Training and Awareness:</strong> all Axoora
                  personnel receive mandatory data protection training upon
                  joining and refresher training at least annually, covering
                  the requirements of the NDPA, secure data handling
                  practices, and incident response procedures.
                </li>
                <li>
                  <strong>e. Continuous Improvement:</strong> we conduct
                  periodic security reviews and penetration tests to identify
                  and remediate vulnerabilities. While no system can guarantee
                  absolute security, we are committed to continuously
                  strengthening our safeguards to protect your personal data.
                </li>
              </ul>
            </section>

            {/* PART 10 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 10: DATA BREACH NOTIFICATION
              </h2>
              <p>
                In the event of a Personal Data Breach, we will notify the
                Nigeria Data Protection Commission within seventy-two (72) hours
                of becoming aware of the breach, in accordance with the NDPA.
                The notification will include, to the extent available, the
                nature of the breach, the categories and approximate number of
                data subjects affected, the likely consequences, and the
                measures taken or proposed to address the breach.
              </p>
              <p>
                Where a Personal Data Breach is likely to result in a high risk
                to your rights and freedoms, we will communicate the breach to
                you without undue delay, providing clear information about what
                occurred and the steps you can take to protect yourself.
              </p>
              <p>
                We maintain a comprehensive internal register of all Personal
                Data Breaches, including the facts, effects, and remedial
                actions taken, regardless of whether the breach is notifiable.
                This register is made available to the NDPC upon request.
              </p>
            </section>

            {/* PART 11 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 11: DATA RETENTION AND DELETION
              </h2>
              <p>
                We retain personal data only for as long as necessary. The
                following retention periods apply:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong>a. KYC and AML Records:</strong>KYC and AML Records: a
                  minimum of five (5) years from the date of the last
                  transaction or the termination of the business relationship,
                  as required the Money Laundering (Prevention and Prohibition)
                  Act 2022.
                </li>
                <li>
                  <strong>b. Financial and Tax Records:</strong>Financial and
                  Tax Records: six (6) years from the end of the relevant
                  financial year, in compliance with applicable tax and
                  financial reporting obligations.
                </li>
                <li>
                  <strong>c. Other Operational Data:</strong>Other Operational
                  Data: retained for the duration of your relationship with us
                  and for a reasonable period thereafter, as necessary for
                  legitimate business purposes such as audit, dispute
                  resolution, or regulatory examination.
                </li>
                <li>
                  <strong>d.</strong> Upon expiry of the applicable retention
                  period, and where no legal obligation or legitimate interest
                  requires continued retention, personal data will be securely
                  deleted, anonymised, or destroyed. Anonymised data that can no
                  longer be linked to any identifiable individual may be
                  retained indefinitely for analytical purposes.
                </li>
              </ul>
            </section>

            {/* PART 12 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 12: CROSS-BORDER TRANSFERS
              </h2>
              <p>
                Your personal data is primarily stored and processed within the
                Federal Republic of Nigeria. We do not, as a matter of routine,
                transfer personal data outside Nigeria. However, in limited
                circumstances for example, where a cloud service provider or
                technical partner hosts infrastructure outside Nigeria, or where
                personal data is shared with international eSIM carrier networks
                for the activation of travel data plans purchased through the
                App a transfer may occur. In such cases, we ensure that any
                cross-border transfer is conducted in accordance with the NDPA.
              </p>
              <p>
                Before transferring personal data to any country outside
                Nigeria, we verify that the recipient jurisdiction provides an
                adequate level of data protection as determined by the NDPC, or
                that an alternative safeguard recognised by the NDPA applies
                such as your explicit consent, the necessity of the transfer for
                the performance of a contract, binding corporate rules, or
                standard contractual clauses approved by the NDPC. We conduct
                and document a transfer impact assessment for any such transfer.
              </p>
              <p>
                We will not transfer your personal data to any jurisdiction that
                does not offer adequate protection unless one of the lawful
                bases for transfer under the NDPA is satisfied. Details of any
                cross-border transfers are recorded in our Data Processing
                Register.
              </p>
            </section>

            {/* PART 13 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 13: DATA PROTECTION OFFICER
              </h2>
              <p>
                In compliance with Section 32 of the NDPA, Axoora has designated
                a Data Protection Officer (DPO) responsible for overseeing this
                Policy, monitoring compliance, serving as the point of contact
                for the NDPC, advising on data protection impact assessments,
                and handling data subject rights requests.
              </p>
              <p className="font-semibold text-[#0D95FE]">
                Email: support@axoora.ai
                <br />
                Phone: +2348138076729
              </p>
            </section>

            {/* PART 14 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 14: COOKIES AND TRACKING
              </h2>
              <p>
                Our mobile application may use analytics tools to collect
                anonymised usage data for improving performance and user
                experience. We do not deploy extensive cookie-based tracking.
                Where tracking technology is used, we will inform you and obtain
                consent in accordance with the NDPA before activation. You may
                manage analytics preferences through the settings within our
                mobile application.
              </p>
            </section>

            {/* PART 15 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 15: THIRD-PARTY LINKS
              </h2>
              <p>
                Our mobile application or communications may contain links to
                websites, platforms, or services operated by third parties. We
                do not control these external resources and are not responsible
                for their data protection practices. We encourage you to review
                the privacy policies of any third-party service before providing
                your personal data to them.
              </p>
            </section>

            {/* PART 16 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 16: CHILDREN&apos;S DATA
              </h2>
              <p>
                Our services are not directed at children under the age of
                thirteen (13). In accordance with the NDPA, we do not knowingly
                collect or process personal data from children under thirteen
                without the verifiable consent of a parent or legal guardian.
                Where we become aware that we have collected data from a child
                without appropriate parental consent, we will take immediate
                steps to delete such data. If you believe that a child under
                thirteen has provided us with personal data, please contact our
                DPO immediately.
              </p>
            </section>

            {/* PART 17 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 17: UPDATES TO THIS POLICY
              </h2>
              <p>
                We may revise this Policy from time to time. Where material
                changes are made, we will notify you through a prominent notice
                within our mobile application, by email, or by other reasonable
                means, at least fourteen (14) days before the changes take
                effect. Your continued use of our services after notification
                constitutes acceptance of the revised Policy.
              </p>
            </section>

            {/* PART 18 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">
                PART 18: CONTACT AND COMPLAINTS
              </h2>
              <p>
                If you have any questions, concerns, or requests regarding this
                Policy or the way we handle your personal data, please contact
                us at:
              </p>
              <div className="bg-[#f9fafc] rounded-2xl p-6 border border-gray-100 space-y-2">
                <p className="font-semibold text-[#0f0f0f]">
                  Address: Suite 08 Block C, Cappador Mall, 85 Aguiyi Ironsi
                  Street Maitama, Abuja
                </p>
                <p className="font-semibold text-[#0D95FE]">
                  Email: support@axoora.ai
                </p>
                <p className="font-semibold text-[#0D95FE]">
                  Phone: +2348138076729
                </p>
              </div>
              <p>
                If you are not satisfied with our response, you have the right
                to lodge a complaint with the NDPC. Information about how to
                file a complaint is available at{" "}
                <a
                  href="https://ndpc.gov.ng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0D95FE] hover:underline font-semibold">
                  https://ndpc.gov.ng
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────── */}
      <footer className="relative w-full bg-white">
        <div className="mx-auto flex min-h-[614px] w-full max-w-[1440px] flex-col items-center px-6 pb-[101px] pt-[80px] md:pt-[163px] md:px-[120px]">
          <nav aria-label="Social links" className="w-full">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 md:gap-x-[57.45px] gap-y-4 md:gap-y-6">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("/") ? (
                    <Link
                      to={link.href}
                      className="inline-flex h-auto items-center gap-[17.93px] p-0 text-text-sec transition-colors hover:text-text-primary">
                      <span className="[font-family:'Manrope',Helvetica] text-center text-[22px] font-medium leading-[33px] tracking-[0] whitespace-nowrap">
                        {link.label}
                      </span>
                      <ArrowUpRight className="h-6 w-6 shrink-0 stroke-[2.5]" />
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-auto items-center gap-[17.93px] p-0 text-text-sec transition-colors hover:text-text-primary">
                      <span className="[font-family:'Manrope',Helvetica] text-center text-[22px] font-medium leading-[33px] tracking-[0] whitespace-nowrap">
                        {link.label}
                      </span>
                      <ArrowUpRight className="h-6 w-6 shrink-0 stroke-[2.5]" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-[45px] flex w-full justify-center">
            <button
              type="button"
              onClick={() => {
                navigate("/");
                setTimeout(
                  () => window.scrollTo({ top: 0, behavior: "smooth" }),
                  50,
                );
              }}
              aria-label="Axoora home"
              className="bg-transparent border-0 p-0 cursor-pointer">
              <img
                className="h-[120px] w-auto object-contain md:h-[150px]"
                alt="axoora logo"
                src="/logo-black.svg"
              />
            </button>
          </div>
          <div className="mt-[129px] w-full">
            <div className="h-0.5 w-full bg-text-sec" />
          </div>
          <div className="mt-[45px] flex w-full flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-4">
              <p className="[font-family:'Manrope',Helvetica] whitespace-nowrap text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary">
                AXOORA AI 2026
              </p>
              <span
                aria-hidden="true"
                className="h-4 w-4 rounded-lg bg-text-sec"
              />
              <p className="[font-family:'Manrope',Helvetica] whitespace-nowrap text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary">
                All rights reserved
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/privacy"
                className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary hover:underline hover:text-text-sec">
                Privacy Policy
              </Link>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#5b5b5b] opacity-40"
              />
              <Link
                to="/terms"
                className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary hover:underline hover:text-text-sec">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
};
