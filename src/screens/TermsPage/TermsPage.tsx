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
import { socialLinks } from '../../lib/links';

const navItems = ["How It Works", "About", "FAQ", "Contact Us"];

export const TermsPage = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <main className="w-full bg-[#f9fafc] min-h-screen">
      {/* ── NAVBAR ─────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-[#f9fafc] py-6 sm:py-8 lg:py-10">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{ backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px)`, backgroundSize: "48px 100%" }}
        />
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col px-4 sm:px-6 lg:px-12">
          <header className="w-full">
            <nav className="flex h-[68px] w-full items-center justify-between gap-6 rounded-full bg-[#020F2E] pl-8 pr-3 shadow-xl max-w-[1200px] mx-auto border border-white/5">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => { navigate("/"); setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50); }}
                  aria-label="Axoora home"
                  className="bg-transparent border-0 p-0 cursor-pointer"
                >
                  <img className="h-[30px] w-auto shrink-0 select-none" alt="axoora logo" src="/logo-white.svg" />
                </button>
              </div>
              <ul className="hidden flex-1 items-center justify-center gap-8 lg:gap-10 lg:flex">
                {navItems.map((item) => (
                  <li key={item}>
                    <Link
                      to={item === "About" ? "/about" : item === "Contact Us" ? "/contact" : item === "How It Works" ? "/#how-it-works" : `/#${item.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-[13.5px] font-normal tracking-[0.1px] text-gray-300 transition-colors hover:text-white font-sans"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 lg:gap-3">
                <Button
                  type="button"
                  className="flex h-[36px] lg:h-[44px] shrink-0 rounded-full bg-[#0D95FE] px-4 lg:px-6 hover:bg-[#0D95FE]/95 transition-all duration-300 font-bold text-white shadow-md text-[12px] lg:text-[13px] items-center gap-1.5 border-0 tracking-wide"
                >
                  <span>Try it now</span>
                  <ArrowUpRight className="h-4 w-4 lg:h-4.5 lg:w-4.5 stroke-[2.8]" />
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
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[100] flex justify-end lg:hidden">
            <div className="absolute inset-0 bg-black/50 transition-opacity" onClick={() => setIsMobileMenuOpen(false)} />
            <div className="relative w-[75%] max-w-sm bg-white h-full flex flex-col pt-8 px-8 pb-12 shadow-2xl animate-in slide-in-from-right duration-300 border-l-4 border-[#0D95FE]">
              <div className="flex justify-end mb-12">
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 border border-gray-800 rounded-full text-gray-800 hover:bg-gray-100 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ul className="flex flex-col gap-10 flex-1 mt-4">
                {navItems.map((item) => (
                  <li key={item}>
                    <Link
                      to={item === "About" ? "/about" : item === "Contact Us" ? "/contact" : `/#${item.toLowerCase().replace(/\s+/g, "-")}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-gray-800 font-sans text-[17px] font-normal"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <Button type="button" className="w-auto inline-flex h-[42px] rounded-full bg-[#0D95FE] px-7 hover:bg-[#0D95FE]/95 font-medium text-white shadow-md text-[13px] items-center justify-center gap-1.5 border-0">
                  <span>Try it now</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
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
              Terms of Service
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#5b5b5b] font-medium lg:max-w-[320px] lg:text-right leading-relaxed font-sans pb-1">
            Last Updated: June 3, 2026. Governing rules for using the AXOORA AI Application and conversational platform.
          </p>
        </div>
      </section>

      {/* ── TERMS CONTENT SECTION ─────────────────── */}
      <section className="w-full bg-[#f9fafc] pb-24 sm:pb-28 lg:pb-36">
        <div className="mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12 w-full max-w-[1200px] px-4 sm:px-6 lg:px-12">
          
          {/* Quick Summary Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-white rounded-[24px] border border-[#e5e7eb]/40 p-6 shadow-md sticky top-6">
              <h3 className="text-base font-bold text-[#0f0f0f] mb-4 font-sans flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#0D95FE]" /> Key Terms Summary
              </h3>
              <ul className="space-y-4 text-xs text-[#5b5b5b] font-sans leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Eligibility:</strong> Must be 18+ years, Nigerian citizen or lawful resident.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>KYC Tiers:</strong> Tiered accounts (1-3) with different limits per CBN regulations.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Banking Partner:</strong> Services provided via CBN-licensed Rubies MFB, NDIC insured.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Deposit Insurance:</strong> Deposits insured up to ₦200,000 by NDIC.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Fees:</strong> All fees transparently displayed before transactions.</span>
                </li>
              </ul>
              <div className="h-px bg-gray-100 my-6" />
              <Link to="/privacy" className="text-xs font-bold text-[#0D95FE] hover:underline flex items-center gap-1">
                <Shield className="w-4 h-4" /> View Privacy Policy
              </Link>
            </div>
          </div>

          {/* Main Legal Content */}
          <div className="lg:col-span-3 bg-white rounded-[28px] shadow-xl border border-[#e5e7eb]/40 p-8 sm:p-12 font-sans text-sm sm:text-base text-[#4b5563] leading-relaxed space-y-10">

            <div className="border-b border-gray-100 pb-6">
              <p className="text-base text-[#1f2937] font-semibold">
                Welcome to Axoora! Please read these Terms of Service and
                Customer Agreement carefully before using our services.
              </p>
              <p className="mt-4">
                Axoora is a digital financial services company incorporated
                under the laws of the Federal Republic of Nigeria. Axoora
                delivers microfinance banking services to customers through a
                strategic partnership with Rubies Microfinance Bank Limited, a
                Microfinance Bank duly licensed by the Central Bank of Nigeria
                (&ldquo;CBN&rdquo;) and insured by the Nigeria Deposit
                Insurance Corporation (&ldquo;Rubies MFB&rdquo; or our
                &ldquo;MFB Partner&rdquo;). All deposit-taking, lending, and
                regulated banking activities described in these Terms are
                conducted through or in conjunction with Rubies MFB, which holds
                the requisite licences under the Banks and Other Financial
                Institutions Act (BOFIA) and applicable CBN regulations. By
                creating an account on the App, you also agree to comply with
                the account opening terms, clearing procedures, and regulatory
                guidelines applicable to Rubies MFB.
              </p>
              <p className="mt-4">
                These Terms constitute a legally binding agreement between you
                and Axoora governing your access to and use of the App and all
                financial products and services made available through the App
                (collectively, the &ldquo;Services&rdquo;). By downloading the
                App, registering for an account, or using any of the Services,
                you confirm that you have read, understood, and agree to be
                bound by these Terms in their entirety. If you do not agree to
                any provision of these Terms, you must not register for an
                account or use the Services and must immediately discontinue
                any use of the App.
              </p>
              <p className="mt-4">
                In addition to these Terms, your use of the Services is also
                governed by our Privacy Policy, our Anti-Money Laundering and
                Combating the Financing of Terrorism (&ldquo;AML/CFT&rdquo;)
                Policy, and any other supplementary policies or guidelines that
                we may publish from time to time (collectively, the
                &ldquo;Related Policies&rdquo;). The Related Policies are
                incorporated into these Terms by reference, and by accepting
                these Terms, you also agree to comply with the Related
                Policies. In the event of any conflict between these Terms and
                any Related Policy, these Terms shall prevail to the extent of
                such conflict unless the Related Policy expressly states
                otherwise.
              </p>
              <p className="mt-4">
                We may revise these Terms and the Related Policies from time to
                time. Where revisions are material, we will provide you with at
                least twenty-one (21) days&apos; prior notice through the App,
                by email, or by SMS before such changes take effect. Your
                continued use of the Services after any revised Terms become
                effective constitutes your acceptance of, and agreement to be
                bound by, the revised Terms. If you do not agree to any revised
                Terms, you must cease using the Services and close your account
                in accordance with Section 19 of these Terms.
              </p>
              <p className="mt-4">
                These Terms are effective as of 1 June 2026 and supersede all
                prior terms of use, customer agreements, or similar documents
                governing the Services.
              </p>
            </div>

            {/* Section 2 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">2. Definitions</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead><tr className="border-b border-gray-200"><th className="text-left py-3 pr-4 font-bold text-[#0f0f0f]">Term</th><th className="text-left py-3 font-bold text-[#0f0f0f]">Definition</th></tr></thead>
                  <tbody className="text-[#4b5563]">
                    <tr className="border-b border-gray-100"><td className="py-3 pr-4 font-semibold whitespace-nowrap">Account</td><td className="py-3">Any savings, current, or other account variant maintained by you on the Platform through our MFB Partner.</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-3 pr-4 font-semibold whitespace-nowrap">App</td><td className="py-3">The Axoora mobile application, available on compatible mobile devices.</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-3 pr-4 font-semibold whitespace-nowrap">BVN</td><td className="py-3">Bank Verification Number, the unique biometric identification number assigned by a CBN-approved institution.</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-3 pr-4 font-semibold whitespace-nowrap">CBN</td><td className="py-3">The Central Bank of Nigeria, the principal regulator of banks and financial institutions in Nigeria.</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-3 pr-4 font-semibold whitespace-nowrap">Customer</td><td className="py-3">Any individual who has registered for an Account and agreed to these Terms.</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-3 pr-4 font-semibold whitespace-nowrap">Fees</td><td className="py-3">All charges, commissions, interest, and other amounts payable by you in connection with the Services.</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-3 pr-4 font-semibold whitespace-nowrap">KYC</td><td className="py-3">Know Your Customer &mdash; the regulatory process of verifying your identity per CBN regulations.</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-3 pr-4 font-semibold whitespace-nowrap">Loan</td><td className="py-3">Any credit facility, advance, or lending product made available through the Services.</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-3 pr-4 font-semibold whitespace-nowrap">NDIC</td><td className="py-3">Nigeria Deposit Insurance Corporation, responsible for insuring deposits of licensed financial institutions.</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-3 pr-4 font-semibold whitespace-nowrap">NIN</td><td className="py-3">National Identification Number, assigned by the National Identity Management Commission (NIMC).</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-3 pr-4 font-semibold whitespace-nowrap">Platform</td><td className="py-3">The App and any associated website, portal, or digital channel through which Services are provided.</td></tr>
                    <tr><td className="py-3 pr-4 font-semibold whitespace-nowrap">Services</td><td className="py-3">All financial products and services offered by Axoora through the Platform.</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">3. Eligibility</h2>
              <p>To register for an Account, you must: (a) be at least eighteen (18) years of age; (b) be a citizen of Nigeria or lawfully resident; (c) possess the legal capacity to enter into a binding agreement; and (d) not be designated on any sanctions list. By registering, you represent and warrant that you satisfy each eligibility requirement. The Services are intended solely for personal, non-commercial use unless specifically authorised by us.</p>
            </section>

            {/* Section 4 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">4. Account Opening and KYC</h2>
              <p>We adopt the tiered KYC framework prescribed by the CBN:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Tier 1:</strong> Requires a valid phone number and BVN. Subject to CBN-prescribed transaction and balance limits.</li>
                <li><strong>Tier 2:</strong> Requires a valid government-issued photo ID and proof of residential address. Higher transaction limits.</li>
                <li><strong>Tier 3:</strong> Requires full documentation including NIN, recent utility bill, passport photograph. Highest transaction limits permitted under CBN regulations.</li>
              </ul>
              <p>We reserve the absolute discretion to approve or reject your Account application. You warrant that all information provided is true, accurate, and complete. You authorise us and our MFB Partner to verify your information against third-party databases, credit bureaux, and government records.</p>
            </section>

            {/* Section 5 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">5. Your Account</h2>
              <p>Upon successful registration and KYC verification, you will be assigned a unique bank account number through our MFB Partner, denominated in Nigerian Naira (NGN). You are responsible for safeguarding all security credentials (PIN, password, biometric data, OTPs). We will never request your PIN, password, or OTP through unsolicited communications.</p>
              <p>You shall be solely liable for all Transactions conducted on your Account using your security credentials, except where you have notified us of a compromise and we failed to take reasonable steps to prevent further unauthorised access. Where you open a joint Account, all parties are jointly and severally liable.</p>
            </section>

            {/* Section 6 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">6. Transactions</h2>
              <p>You may fund your Account by bank transfer, debit or credit card, or other available methods. All Transactions are subject to daily and per-transaction limits as prescribed by the CBN for your Account tier. A Transaction that has been completed and confirmed is final and irrevocable.</p>
              <p>We reserve the right to refuse, delay, or reverse any Transaction where: (a) insufficient funds; (b) suspected fraud or money laundering; (c) unclear instructions; (d) limit exceeded; (e) required by law; or (f) system error or force majeure.</p>
            </section>

            {/* Section 7 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">7. Deposits and Savings</h2>
              <p>Through our MFB Partner, we accept savings deposits, time deposits, target savings, and demand deposits. Your Account may earn interest at rates communicated through the App. Your deposits are insured by the NDIC up to a maximum of Two Hundred Thousand Naira (₦200,000) per depositor, as prescribed by Section 25(1)(b) of the NDIC Act 2023.</p>
            </section>

            {/* Section 8 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">8. Loans and Credit Facilities</h2>
              <p>Subject to eligibility and creditworthiness, we may offer Loan facilities. By applying, you consent to credit assessments including credit bureau reports. Loan terms including principal, interest rate, APR, repayment schedule, and all Fees will be disclosed before acceptance.</p>
              <p>In accordance with the CBN Consumer Protection Regulations, you are entitled to a cooling-off period of three (3) working days from the date you accept a Loan. You may request early repayment; early liquidation fees shall not apply to consumer and SME loans with variable interest rates.</p>
            </section>

            {/* Section 9 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">9. Fees and Charges</h2>
              <p>We may charge Fees including transaction fees, account maintenance fees, wallet creation fees, verification fees, Loan processing fees, and late payment fees. All Fees will be transparently displayed on the App before you complete a Transaction. We will provide at least twenty-one (21) days&apos; notice of material Fee changes.</p>
            </section>

            {/* Section 10 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">10. Statements and Records</h2>
              <p>You may access your transaction history and Account statements through the App. You must notify us of any discrepancy within thirty (30) days. Our records of Transactions shall be prima facie evidence of the Transactions carried out on your Account.</p>
            </section>

            {/* Section 11 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">11. Data Protection</h2>
              <p>Your personal data is governed by our Privacy Policy. We process data for identity verification, AML/CFT compliance, service provision, credit assessments, and regulatory reporting. We share data with our MFB Partner, regulatory authorities, Credit Bureaux, and third-party service providers subject to appropriate confidentiality obligations.</p>
              <p>We process your data in compliance with the Nigeria Data Protection Act 2023. We retain your data for the duration of your relationship and for a minimum of five (5) years after Account closure.</p>
            </section>

            {/* Section 12 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">12. Anti-Money Laundering</h2>
              <p>We comply with the Money Laundering (Prevention and Prohibition) Act 2022, the Terrorism (Prevention and Prohibition) Act 2022, and CBN AML/CFT Regulations. We may request information regarding your Transactions and source of funds. We reserve the right to suspend or close your Account without prior notice if we suspect money laundering, terrorism financing, fraud, or any unlawful activity.</p>
            </section>

            {/* Section 13 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">13. Electronic Banking Services</h2>
              <p>The Services are delivered primarily through the App on compatible Android and iOS devices. By opening an Account, you consent to receiving electronic communications including SMS alerts, email notifications, and push notifications. You are solely responsible for the security of your mobile device. The App may be temporarily unavailable due to maintenance or circumstances beyond our control.</p>
            </section>

            {/* Section 14 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">14. Conversational AI Interface</h2>
              <p>The App includes a conversational AI assistant for performing financial actions via text or voice. You are solely responsible for reviewing and confirming all transaction details before authorisation. Any financial insights or recommendations generated by the AI are for informational purposes only and do not constitute professional financial advice. We shall not be liable for losses arising from incorrectly parsed instructions where you authorised the resulting Transaction without verifying details.</p>
            </section>

            {/* Section 15 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">15. Pay Circles and Group Savings</h2>
              <p>The App may offer &ldquo;Pay Circles&rdquo; &mdash; group savings and contribution features (commonly known as Ajo or Esusu). Axoora acts solely as the technology facilitator and does not guarantee contributions, performance, or conduct of any participant. We shall not be liable for any loss arising from a participant&apos;s failure to contribute or any dispute between members.</p>
            </section>

            {/* Section 16 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">16. Global eSIM Data Plans</h2>
              <p>The App may allow you to purchase international eSIM data plans provided by third-party global carrier networks. Axoora acts as a reseller or facilitator and is not the telecommunications service provider. We do not guarantee speed, coverage, or reliability of third-party networks. You are responsible for verifying device compatibility before purchase.</p>
            </section>

            {/* Section 17 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">17. Solar Financing</h2>
              <p>The App may offer solar energy instalment financing. This is a credit product subject to separate credit approval and the general Loan terms in Section 8. Specific terms including equipment description, total cost, instalment schedule, interest rate, and collateral terms will be disclosed before opt-in. The cooling-off period and early repayment provisions in Sections 8.6 and 8.7 apply equally.</p>
            </section>

            {/* Section 18 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">18. Intellectual Property</h2>
              <p>All intellectual property rights in the App, Platform, and Services are the exclusive property of Axoora or its licensors. We grant you a limited, non-exclusive, non-transferable, revocable licence to use the App solely for accessing the Services. You must not copy, reverse engineer, distribute, or otherwise make the App available to any third party.</p>
            </section>

            {/* Section 19 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">19. Prohibited Activities</h2>
              <p>You shall not use your Account for: (a) money laundering or proceeds of crime; (b) fraud or deceptive activity; (c) terrorism financing; (d) any activity violating applicable law; (e) providing false information; (f) allowing third-party access to your Account; (g) circumventing security features; (h) using automated means to access the Platform; or (i) any activity detrimental to the integrity or security of the Services.</p>
            </section>

            {/* Section 20 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">20. Liability and Disclaimers</h2>
              <p>The Services are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. We make no representations or warranties regarding the Services. We shall not be liable for indirect, incidental, special, consequential, or punitive damages. Our total aggregate liability shall not exceed the total Fees paid by you in the twelve (12) months preceding the first claim.</p>
              <p>Nothing shall exclude liability for death or personal injury caused by negligence, fraud, or any liability that cannot be lawfully excluded under Nigerian law.</p>
            </section>

            {/* Section 21 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">21. Indemnification</h2>
              <p>You agree to indemnify, defend, and hold harmless Axoora, its MFB Partner, and their affiliates from claims arising out of: (a) breach of these Terms; (b) unlawful use of the Services; (c) false or inaccurate information provided; (d) unauthorised use of your Account; or (e) infringement of third-party rights. Your indemnification obligations survive termination of these Terms.</p>
            </section>

            {/* Section 22 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">22. Complaints and Dispute Resolution</h2>
              <p>You may submit complaints through the in-app support feature, email to support@axoora.ai, or telephone at +234 813 807 6729. We will acknowledge complaints within 24 hours with a tracking number and expected resolution timeline. If dissatisfied, you may escalate to the Consumer Protection Department of the CBN at cpd@cbn.gov.ng.</p>
            </section>

            {/* Section 23 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">23. Suspension and Termination</h2>
              <p>We may immediately suspend your Account without prior notice if: (a) suspected unlawful activity; (b) required by regulatory authority or court order; (c) Account compromise; or (d) imminent risk to Platform security. We may suspend or terminate upon 21 days&apos; notice for breach of Terms or failure to provide KYC documentation.</p>
              <p>You may close your Account at any time, provided all outstanding balances are repaid. Accounts inactive for six (6) months will be classified as dormant. Termination does not affect accrued rights, obligations, or liabilities.</p>
            </section>

            {/* Section 24 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">24. Changes to Terms</h2>
              <p>We reserve the right to amend these Terms at any time. For material changes, we will provide at least twenty-one (21) days&apos; prior notice. Your continued use of the Services after the effective date of any amended Terms constitutes acceptance. If you do not agree, you must cease using the Services and close your Account.</p>
            </section>

            {/* Section 25 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">25. General Provisions</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Governing Law:</strong> These Terms are governed by the laws of the Federal Republic of Nigeria.</li>
                <li><strong>Severability:</strong> Invalid provisions shall not affect the remaining provisions.</li>
                <li><strong>Waiver:</strong> No failure or delay in exercising any right shall operate as a waiver.</li>
                <li><strong>Assignment:</strong> You may not assign your rights without our prior written consent.</li>
                <li><strong>Entire Agreement:</strong> These Terms and Related Policies constitute the entire agreement.</li>
                <li><strong>Force Majeure:</strong> We shall not be liable for failure or delay due to events beyond our reasonable control.</li>
                <li><strong>Language:</strong> These Terms are in English.</li>
                <li><strong>Regulatory Compliance:</strong> Our obligations under applicable laws may require actions that override terms of this agreement.</li>
              </ul>
            </section>

            {/* Section 26 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">26. Governing Law and Dispute Resolution</h2>
              <p>These Terms are governed by the laws of the Federal Republic of Nigeria. In the event of any dispute, you agree to first attempt resolution through our internal complaints process. If unresolved, the dispute shall be referred to Arbitration on an individual basis.</p>
            </section>

            {/* Section 27 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">27. Deposit Insurance</h2>
              <p>Your deposits are insured under the NDIC deposit insurance scheme in accordance with the NDIC Act 2023. In the event of licence revocation or suspension of payment, each depositor is entitled to a maximum insured amount as prescribed by law (currently ₦200,000 for Microfinance Bank depositors, pursuant to Section 25(1)(b) of the NDIC Act 2023). For more information, visit <a href="https://www.ndic.gov.ng" target="_blank" rel="noopener noreferrer" className="text-[#0D95FE] hover:underline font-semibold">www.ndic.gov.ng</a>.</p>
            </section>

            {/* Section 28 */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#0f0f0f] font-sans">28. Contact Information</h2>
              <div className="bg-[#f9fafc] rounded-2xl p-6 border border-gray-100 space-y-2">
                <p className="font-semibold text-[#0f0f0f]">Company Name: Axoora Financial Technologies Limited</p>
                <p className="font-semibold text-[#0D95FE]">Email: support@axoora.ai</p>
                <p className="font-semibold text-[#0D95FE]">Telephone: +234 813 807 6729</p>
              </div>
              <p>For complaints that cannot be resolved through our internal process, you may escalate to the Consumer Protection Department of the Central Bank of Nigeria at cpd@cbn.gov.ng.</p>
              <p className="font-semibold text-[#1f2937] mt-4">By registering for an Account or using the Services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service and Customer Agreement.</p>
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
                      className="inline-flex h-auto items-center gap-[17.93px] p-0 text-text-sec transition-colors hover:text-text-primary"
                    >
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
                      className="inline-flex h-auto items-center gap-[17.93px] p-0 text-text-sec transition-colors hover:text-text-primary"
                    >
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
              onClick={() => { navigate("/"); setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50); }}
              aria-label="Axoora home"
              className="bg-transparent border-0 p-0 cursor-pointer"
            >
              <img className="h-[120px] w-auto object-contain md:h-[150px]" alt="axoora logo" src="/logo-black.svg" />
            </button>
          </div>
          <div className="mt-[129px] w-full">
            <div className="h-0.5 w-full bg-text-sec" />
          </div>
          <div className="mt-[45px] flex w-full flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-4">
              <p className="[font-family:'Manrope',Helvetica] whitespace-nowrap text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary">
                AXXORA AI 2026
              </p>
              <span
                aria-hidden="true"
                className="h-4 w-4 rounded-lg bg-text-sec"
              />
              <p className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary whitespace-nowrap">All right reserved</p>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/privacy"
                className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary hover:underline hover:text-text-sec"
              >
                Privacy Policy
              </Link>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#5b5b5b] opacity-40" />
              <Link
                to="/terms"
                className="[font-family:'Manrope',Helvetica] text-center text-lg font-medium leading-[27px] tracking-[0] text-text-primary hover:underline hover:text-text-sec"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
};
