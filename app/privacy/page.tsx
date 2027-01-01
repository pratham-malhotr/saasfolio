import { StaticPageSchema } from "@/components/seo/StaticPageSchema";
import { pageMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import { Lock, Mail } from "lucide-react";
import { SUPPORT_EMAIL, SUPPORT_EMAIL_HREF } from "@/lib/site-contact";

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description: 'Read the SaaSFolio privacy policy to learn how information is collected, used and stored when you browse software deals, reviews and community pages.',
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white pt-28 pb-24">
      <StaticPageSchema name="Privacy policy" description={metadata.description as string} path="/privacy" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 uppercase tracking-widest mb-6">
          <Link href="/" className="hover:text-[#C6FF3D] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-zinc-300">Privacy Policy</span>
        </div>

        {/* Header */}
        <div className="mb-12 border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-4 font-mono text-xs text-[#C6FF3D]">
            <Lock className="w-3.5 h-3.5" />
            <span>LEGAL & DATA PROTECTION</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tighter text-white mb-3">
            SAASFOLIO PRIVACY POLICY
          </h1>
          <p className="font-mono text-xs text-zinc-500">
            UPDATED: DECEMBER 26, 2026
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-10 font-sans text-sm text-zinc-300 leading-relaxed">
          
          <section>
            <h2 className="font-display font-bold text-xl text-white uppercase mb-3 flex items-center gap-2">
              <span className="font-mono text-xs text-[#C6FF3D]">01.</span>
              <span>Overview & Scope</span>
            </h2>
            <p>
              SaaSFolio (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the software-discount directory at{" "}
              <strong className="text-white">saasfolio.tech</strong>. This policy explains account and form data, browser storage, optional analytics and affiliate links. The providers named below may process information under their own policies when their services are enabled.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-white uppercase mb-3 flex items-center gap-2">
              <span className="font-mono text-xs text-[#C6FF3D]">02.</span>
              <span>Information We Collect</span>
            </h2>
            <p className="mb-3">
              We collect information in the following limited categories:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-zinc-400">
              <li>
                <strong className="text-zinc-200">Account Credentials:</strong> Account signup uses Supabase Auth to process your email address and password. When enabled, Google or Apple sign-in provides identity details such as your provider-confirmed email and available profile name; Apple may provide a private relay address. Your Google or Apple password is entered with that provider. Profile settings contain your display name and optional biography. Supabase stores salted password hashes for email/password accounts.
              </li>
              <li>
                <strong className="text-zinc-200">Messages and Submissions:</strong> Contact and software-submission forms collect the details you enter when the online submission service is configured. Community and article drafts, comments and session feedback are browser-local previews and are not shared publicly by the current implementation.
              </li>
              <li>
                <strong className="text-zinc-200">Discount Code Submissions:</strong> When you submit a discount code we store the code, its details and your email address, and check published web pages for the code automatically. If the check approves it, we publish the code, confirmed terms and the website where it was found. We do not publish your email address, your name or the link you gave us. We use the address to send you the decision and to look up your submission. If you tell us whether a code worked, we add your answer to a daily count for that code; the count does not contain your name, email address, IP address or any other identifier, and your browser remembers your answer in local storage.
              </li>
              <li>
                <strong className="text-zinc-200">Code Alerts:</strong> If you ask us to tell you when a brand has a code, we store your email address and the brand. We email you once to confirm and once when a code appears, then delete your address. Requests you do not confirm are deleted after 7 days. SaaSFolio has no newsletter of its own; The Owner&apos;s Brief is a separate newsletter on beehiiv with its own signup.
              </li>
              <li>
                <strong className="text-zinc-200">Technical Device Logs:</strong> Our hosting and authentication providers may process request logs for operation and abuse prevention. Server form limits use a keyed hash derived from the client address supplied by the hosting proxy. We do not claim that provider logs are automatically anonymized after a fixed period.
              </li>
            </ul>
          </section>

          <section id="analytics" className="scroll-mt-28 space-y-4">
            <h2 className="font-display font-bold text-xl text-white">Visit totals and optional analytics</h2>
            <p>Our own server adds up how often each public page is opened, how often a brand&apos;s code is copied and how often its offer link is clicked, as totals per day. This uses no cookie or browser storage, and we do not store your IP address, browser details or any identifier with a total. Pages and code copies are not counted when Do Not Track or Global Privacy Control is on.</p>
            <p>Google Analytics loads only after you allow optional analytics. It measures public page visits, search result counts, coupon-copy outcomes, offer and correction-link clicks, and loading performance. Account, staff, authentication and submission pages are excluded from our analytics events; our events omit search text, coupon values, form contents and URL query strings. Google may process technical device and network information under its own policy. Advertising storage and personalization remain disabled.</p>
            <p>Change or withdraw your choice using Privacy preferences in the footer. Your choice is stored in this browser for up to 180 days. Browser Do Not Track and Global Privacy Control signals keep optional analytics disabled. Essential authentication and security storage work independently of this choice.</p>
          </section>

          <section id="advertising" className="scroll-mt-28 space-y-4">
            <h2 className="font-display font-bold text-xl text-white">Affiliate funding and external links</h2>
            <p>SaaSFolio is affiliate funded and does not serve display advertising. We do not load Google AdSense scripts or publish an AdSense verification tag. Some provider links may earn a referral commission when a reader makes an eligible purchase.</p>
            <p>When you follow a provider link, the destination may use referral parameters, cookies or other attribution technologies under its own privacy policy. Review that policy and the provider’s choices before sharing information or purchasing. Optional analytics on SaaSFolio remain controlled separately through Privacy preferences.</p>
            <p>Read our <Link href="/affiliate-disclosure" className="text-[#C6FF3D] underline">affiliate disclosure</Link> for how recommendations and provider links are funded.</p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-white uppercase mb-3 flex items-center gap-2">
              <span className="font-mono text-xs text-[#C6FF3D]">03.</span>
              <span>Cookies & Local Client Storage</span>
            </h2>
            <p className="mb-3">
              SaaSFolio utilizes limited browser storage mechanisms:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-zinc-400">
              <li>
                <strong className="text-zinc-200">Session and Preference Storage:</strong> Account sessions use HttpOnly cookies. Saved articles and offers are stored in Supabase under the signed-in account. Browser-only community previews and preferences can use local storage; these are separate from the account session.
              </li>
              <li>
                <strong className="text-zinc-200">Chat Assistant:</strong> When you ask the site assistant about software, your message, up to six recent chat messages and the brand page you are on are sent to our server. For some questions we pass them to Groq, an AI provider, to word the answer. We remove email addresses and long numbers first, do not save chats on our servers, and do not use them for advertising. The conversation stays in your browser tab and is gone when you close it. Please do not share personal or payment details in the chat.
              </li>
              <li>
                <strong className="text-zinc-200">Email:</strong> Mail sent to our address is stored in our mailbox and database. Routine messages are sorted and answered automatically with the help of Groq, an AI provider. We remove email addresses and long numbers before passing the text on. Automatic replies say so, and you can ask for a personal answer by replying with the word &quot;human&quot;.
              </li>
              <li>
                <strong className="text-zinc-200">Affiliate Referral Parameters:</strong> When clicking outward affiliate links (via our <code className="text-zinc-300">/go/[id]</code> redirect gateway), destination partner platforms may set an affiliate tracking cookie to attribute software purchases and commission splits.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-white uppercase mb-3 flex items-center gap-2">
              <span className="font-mono text-xs text-[#C6FF3D]">04.</span>
              <span>How We Protect and Retain Data</span>
            </h2>
            <p>
              The production site uses HTTPS. Account session cookies are configured as HttpOnly, SameSite=Lax, and Secure in production. Database access policies restrict saved items to their account owner, and the inquiry inbox requires administrator authorization. Supabase processes account and database information; Resend processes newsletter confirmations and emails about brand and discount code submissions. Contact, vendor and code submissions remain stored for operational review. Hosting and service providers also have their own data handling and retention policies.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-white uppercase mb-3 flex items-center gap-2">
              <span className="font-mono text-xs text-[#C6FF3D]">05.</span>
              <span>Privacy Requests</span>
            </h2>
            <p className="mb-3">
              Contact us with the email address associated with your account or inquiry to request help with the following. We may need to verify ownership before acting:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-zinc-400">
              <li>Access to or a copy of personal information associated with your account.</li>
              <li>Signed-in account holders can download account data and request permanent account removal from their profile. Deletion requires a recent sign-in and any required authenticator verification. Linked private submissions are redacted; published editorial content is retained without its deleted-account attribution. Contact support for records that cannot be handled through your account.</li>
              <li>Newsletter cancellation using the unsubscribe link in your signup email or a support request. Newsletter signup is inactive until you confirm your email.</li>
              <li>Corrections to inaccurate contact, profile, or submission information.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-white uppercase mb-3 flex items-center gap-2">
              <span className="font-mono text-xs text-[#C6FF3D]">06.</span>
              <span>Contact Us About Privacy</span>
            </h2>
            <p className="mb-4">
              If you have any questions regarding this policy, wish to execute a deletion request, or report a security concern, email SaaSFolio:
            </p>
            <div className="p-4 rounded-xl bg-[#09090C] border border-white/10 flex items-center gap-3">
              <Mail className="w-5 h-5 shrink-0 text-[#C6FF3D]" />
              <a href={SUPPORT_EMAIL_HREF} className="min-w-0 break-all font-mono text-sm text-white hover:text-[#C6FF3D] underline">{SUPPORT_EMAIL}</a>
            </div>
          </section>

        </div>

      </div>
    </div>
  );
}
