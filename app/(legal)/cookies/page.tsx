import Link from "next/link";
import { ArrowLeft, Cookie, Info, ListChecks, Table, Globe, Settings, RefreshCw, Mail } from "lucide-react";

export default function CookiePolicyPage() {
  const lastUpdated = "December 10, 2026";

  const sections = [
    { id: "introduction", title: "1. Introduction", icon: <Info size={16} /> },
    { id: "what-are-cookies", title: "2. What Are Cookies?", icon: <Cookie size={16} /> },
    { id: "how-we-use", title: "3. How We Use Cookies", icon: <ListChecks size={16} /> },
    { id: "types", title: "4. Types of Cookies We Use", icon: <Table size={16} /> },
    { id: "third-party", title: "5. Third-Party Cookies", icon: <Globe size={16} /> },
    { id: "management", title: "6. Managing Your Cookies", icon: <Settings size={16} /> },
    { id: "changes", title: "7. Changes to This Policy", icon: <RefreshCw size={16} /> },
    { id: "contact", title: "8. Contact Us", icon: <Mail size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Cookie Policy</h1>
          <p className="mt-2 text-sm text-slate-500">Last updated: {lastUpdated}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          
          {/* Sticky Table of Contents (Desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="mb-3 px-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                Table of Contents
              </h3>
              <nav className="space-y-1">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-emerald-700"
                  >
                    {section.icon}
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-emerald-600 prose-a:no-underline hover:prose-a:underline prose-li:marker:text-emerald-500">
              
              <section id="introduction" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Info className="text-emerald-600" size={24} />
                  1. Introduction
                </h2>
                <p>
                  This Cookie Policy explains how PyLearn ("we," "our," or "us") uses cookies and similar tracking technologies on our website and interactive learning platform (the "Service"). It is designed to help you understand what cookies are, why we use them, and the choices you have regarding their use.
                </p>
                <p>
                  This policy should be read in conjunction with our <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms of Service</Link>, which explain how we collect, use, and protect your personal information more broadly.
                </p>
              </section>

              <section id="what-are-cookies" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Cookie className="text-emerald-600" size={24} />
                  2. What Are Cookies?
                </h2>
                <p>
                  Cookies are small text files that are placed on your device (computer, tablet, or mobile phone) when you visit a website. They are widely used to make websites work, or to work more efficiently, as well as to provide information to the website owners.
                </p>
                <p className="mt-4">
                  Cookies can be:
                </p>
                <ul className="mt-2 space-y-2">
                  <li>
                    <strong>Session cookies:</strong> Temporary cookies that are deleted when you close your browser. We use these to keep you logged in during your visit.
                  </li>
                  <li>
                    <strong>Persistent cookies:</strong> Cookies that remain on your device for a set period of time or until you manually delete them. We use these to remember your preferences between visits.
                  </li>
                  <li>
                    <strong>First-party cookies:</strong> Set directly by PyLearn on your device.
                  </li>
                  <li>
                    <strong>Third-party cookies:</strong> Set by a domain other than the one you are visiting, typically by service providers we work with.
                  </li>
                </ul>
                <p className="mt-4">
                  In addition to cookies, we also use similar technologies such as <strong>localStorage</strong> and <strong>sessionStorage</strong> in your browser to store non-sensitive data like your learning progress, theme preferences, and editor state.
                </p>
              </section>

              <section id="how-we-use" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <ListChecks className="text-emerald-600" size={24} />
                  3. How We Use Cookies
                </h2>
                <p>We use cookies and similar technologies for the following purposes:</p>
                <ul className="mt-4 space-y-2">
                  <li>
                    <strong>Authentication:</strong> To keep you signed in securely and protect your account. Our session cookie (<code>python_academy_session</code>) contains a signed JSON Web Token (JWT) that verifies your identity without storing sensitive data on your device.
                  </li>
                  <li>
                    <strong>Progress Tracking:</strong> To save your lesson completion, quiz scores, and assessment history locally so your learning journey persists across sessions.
                  </li>
                  <li>
                    <strong>Preferences:</strong> To remember your chosen theme (light/dark mode), language, and other personalization settings.
                  </li>
                  <li>
                    <strong>Security:</strong> To detect and prevent unauthorized access to accounts, including through CSRF (Cross-Site Request Forgery) protections.
                  </li>
                  <li>
                    <strong>Analytics:</strong> To understand how learners use the platform, which lessons are most popular, and where users encounter difficulties — helping us improve the educational experience.
                  </li>
                </ul>
              </section>

              <section id="types" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Table className="text-emerald-600" size={24} />
                  4. Types of Cookies We Use
                </h2>
                <p>The table below details the specific cookies used on the PyLearn platform:</p>

                <div className="mt-6 overflow-x-auto not-prose">
                  <table className="w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="text-left px-4 py-3 font-bold text-slate-900 border-b border-slate-200">Name</th>
                        <th className="text-left px-4 py-3 font-bold text-slate-900 border-b border-slate-200">Purpose</th>
                        <th className="text-left px-4 py-3 font-bold text-slate-900 border-b border-slate-200">Type</th>
                        <th className="text-left px-4 py-3 font-bold text-slate-900 border-b border-slate-200">Duration</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="px-4 py-3 font-mono text-xs text-slate-700">python_academy_session</td>
                        <td className="px-4 py-3 text-slate-600">Authentication (JWT)</td>
                        <td className="px-4 py-3">
                          <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">Essential</span>
                        </td>
                        <td className="px-4 py-3 text-slate-600">7 days</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-mono text-xs text-slate-700">localStorage</td>
                        <td className="px-4 py-3 text-slate-600">Learning progress, theme, editor state</td>
                        <td className="px-4 py-3">
                          <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">Essential</span>
                        </td>
                        <td className="px-4 py-3 text-slate-600">Until cleared</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-mono text-xs text-slate-700">_pl_analytics</td>
                        <td className="px-4 py-3 text-slate-600">Anonymous usage analytics</td>
                        <td className="px-4 py-3">
                          <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700">Analytics</span>
                        </td>
                        <td className="px-4 py-3 text-slate-600">1 year</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-mono text-xs text-slate-700">_pl_csrf</td>
                        <td className="px-4 py-3 text-slate-600">Cross-site request forgery protection</td>
                        <td className="px-4 py-3">
                          <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">Essential</span>
                        </td>
                        <td className="px-4 py-3 text-slate-600">Session</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="mt-6">
                  <strong>Essential cookies</strong> are strictly necessary for the Service to function and cannot be disabled. Without them, features like logging in, saving progress, and running code would not work.
                </p>
              </section>

              <section id="third-party" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Globe className="text-emerald-600" size={24} />
                  5. Third-Party Cookies
                </h2>
                <p>
                  In some cases, we use cookies provided by trusted third parties. The following section details which third-party cookies you might encounter through the Service:
                </p>
                <ul className="mt-4 space-y-2">
                  <li>
                    <strong>Analytics Services:</strong> We may use privacy-respecting analytics providers (such as Plausible or Fathom) to collect anonymous usage statistics. These services do not track personal identifiers.
                  </li>
                  <li>
                    <strong>Monaco Editor:</strong> Our in-browser code editor may use local storage to cache language definitions and themes for performance. This data never leaves your device.
                  </li>
                  <li>
                    <strong>Code Execution Sandbox:</strong> When you submit Python code, it is executed in an isolated environment. No cookies are sent to the execution backend — only the code itself.
                  </li>
                </ul>
                <p className="mt-4">
                  We do <strong>not</strong> use third-party cookies for advertising, marketing, or cross-site tracking purposes.
                </p>
              </section>

              <section id="management" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Settings className="text-emerald-600" size={24} />
                  6. Managing Your Cookies
                </h2>
                <p>
                  You have several options to control how cookies are used on the Service:
                </p>
                <ul className="mt-4 space-y-2">
                  <li>
                    <strong>Browser Settings:</strong> Most web browsers allow you to control cookies through their settings. You can usually find these in the "Options" or "Preferences" menu of your browser. You can block all cookies, delete existing cookies, or set preferences for certain websites.
                  </li>
                  <li>
                    <strong>Opting Out of Analytics:</strong> If you wish to opt out of our anonymous analytics tracking, you can install browser extensions like "Do Not Track" or use your browser's "Do Not Track" signal.
                  </li>
                  <li>
                    <strong>Account Settings:</strong> You can delete your account entirely from your <Link href="/settings">Account Settings</Link> page, which will also clear all server-side data associated with your account.
                  </li>
                  <li>
                    <strong>Clearing Local Storage:</strong> To clear your locally stored learning progress and preferences, use your browser's "Clear browsing data" feature and select "Cookies and other site data."
                  </li>
                </ul>
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <p className="text-sm text-amber-900">
                    <strong>Important:</strong> Please note that if you disable essential cookies, you will not be able to log in, save progress, or use the code execution features of the Service.
                  </p>
                </div>
              </section>

              <section id="changes" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <RefreshCw className="text-emerald-600" size={24} />
                  7. Changes to This Policy
                </h2>
                <p>
                  We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or our data practices. When we make changes, we will update the "Last updated" date at the top of this page. If the changes are significant, we may provide additional notice (such as a banner on the homepage).
                </p>
                <p className="mt-4">
                  We encourage you to review this Cookie Policy periodically to stay informed about how we are protecting your information.
                </p>
              </section>

              <section id="contact" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Mail className="text-emerald-600" size={24} />
                  8. Contact Us
                </h2>
                <p>
                  If you have any questions about our use of cookies or this Cookie Policy, please contact us at:
                </p>
                <div className="mt-4 rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <p className="font-semibold text-slate-900">PyLearn Privacy Team</p>
                  <p className="text-sm text-slate-600">Email: <a href="mailto:privacy@pylearn.dev" className="text-emerald-600 hover:underline">privacy@pylearn.dev</a></p>
                  <p className="text-sm text-slate-600">Address: 123 Innovation Drive, Tech City, TC 90210</p>
                </div>
                <p className="mt-4">
                  For more information about how we handle your personal data, please also see our <Link href="/privacy">Privacy Policy</Link>.
                </p>
              </section>

            </div>
          </article>
        </div>
      </div>
    </div>
  );
}