import Link from "next/link";
import { ArrowLeft, Scale, FileText, User, ShieldAlert, Code, Lock, Ban, AlertTriangle, Mail } from "lucide-react";

export default function TermsOfServicePage() {
  const lastUpdated = "December 10, 2026";

  const sections = [
    { id: "agreement", title: "1. Agreement to Terms", icon: <FileText size={16} /> },
    { id: "service", title: "2. Description of Service", icon: <Code size={16} /> },
    { id: "accounts", title: "3. User Accounts", icon: <User size={16} /> },
    { id: "acceptable-use", title: "4. Acceptable Use Policy", icon: <Ban size={16} /> },
    { id: "ip", title: "5. Intellectual Property", icon: <Lock size={16} /> },
    { id: "code-execution", title: "6. Code Execution & Security", icon: <ShieldAlert size={16} /> },
    { id: "termination", title: "7. Termination", icon: <Ban size={16} /> },
    { id: "disclaimer", title: "8. Disclaimers", icon: <AlertTriangle size={16} /> },
    { id: "liability", title: "9. Limitation of Liability", icon: <Scale size={16} /> },
    { id: "governing-law", title: "10. Governing Law", icon: <Scale size={16} /> },
    { id: "contact", title: "11. Contact Information", icon: <Mail size={16} /> },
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
          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Terms of Service</h1>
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
              
              <section id="agreement" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <FileText className="text-emerald-600" size={24} />
                  1. Agreement to Terms
                </h2>
                <p>
                  These Terms of Service ("Terms") constitute a legally binding agreement between you and PyLearn ("we," "our," or "us") governing your access to and use of the PyLearn website, interactive learning platform, and any related services (collectively, the "Service").
                </p>
                <p>
                  By accessing, browsing, or using the Service, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree to these Terms, you must not access or use the Service.
                </p>
              </section>

              <section id="service" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Code className="text-emerald-600" size={24} />
                  2. Description of Service
                </h2>
                <p>
                  PyLearn provides an interactive, web-based platform for learning the Python programming language. The Service includes, but is not limited to:
                </p>
                <ul className="mt-4 space-y-2">
                  <li>Structured learning tracks (Beginner, Intermediate, Advanced).</li>
                  <li>In-browser code editors and isolated execution environments.</li>
                  <li>Automated assessment, grading, and feedback systems.</li>
                  <li>Progress tracking, dashboards, and community features.</li>
                </ul>
                <p className="mt-4">
                  We reserve the right to modify, suspend, or discontinue any part of the Service at any time, with or without notice.
                </p>
              </section>

              <section id="accounts" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <User className="text-emerald-600" size={24} />
                  3. User Accounts
                </h2>
                <p>To access certain features of the Service, you must create an account. You agree to:</p>
                <ul className="mt-4 space-y-2">
                  <li>Provide accurate, current, and complete information during registration.</li>
                  <li>Maintain the security of your password and accept all risks of unauthorized access to your account.</li>
                  <li>Notify us immediately if you discover or suspect any security breaches related to your account.</li>
                  <li>Be at least 13 years of age (or the minimum age of digital consent in your jurisdiction).</li>
                </ul>
                <p className="mt-4">
                  You are solely responsible for all activities that occur under your account. We reserve the right to disable any user account at any time if, in our opinion, you have failed to comply with any of these Terms.
                </p>
              </section>

              <section id="acceptable-use" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Ban className="text-emerald-600" size={24} />
                  4. Acceptable Use Policy
                </h2>
                <p>
                  You agree not to use the Service to engage in any activity that is unlawful, harmful, or disruptive. Prohibited conduct includes, but is not limited to:
                </p>
                <ul className="mt-4 space-y-2">
                  <li>Attempting to bypass, reverse engineer, or exploit the isolated code execution sandbox.</li>
                  <li>Uploading or executing malicious code, viruses, or scripts designed to harm the Service or other users.</li>
                  <li>Using automated systems, bots, or scrapers to access the Service or extract data without our express written permission.</li>
                  <li>Harassing, abusing, or harming another person, including our employees or other users.</li>
                  <li>Impersonating any person or entity, or falsely stating your affiliation with a person or entity.</li>
                </ul>
              </section>

              <section id="ip" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Lock className="text-emerald-600" size={24} />
                  5. Intellectual Property
                </h2>
                <p>
                  <strong>Our Content:</strong> The Service, including its original content, features, functionality, lesson materials, quizzes, and branding, is owned by PyLearn and is protected by international copyright, trademark, and other intellectual property laws.
                </p>
                <p className="mt-4">
                  <strong>Your Content:</strong> You retain ownership of any code, projects, or submissions you create on the Service. However, by submitting content, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and display your content solely for the purpose of operating, grading, and improving the Service.
                </p>
              </section>

              <section id="code-execution" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <ShieldAlert className="text-emerald-600" size={24} />
                  6. Code Execution & Security
                </h2>
                <p>
                  The Service provides an isolated, sandboxed environment for executing Python code. While we implement industry-standard security measures to contain code execution, you acknowledge that:
                </p>
                <ul className="mt-4 space-y-2">
                  <li>The execution environment is provided "as is" for educational purposes.</li>
                  <li>We are not responsible for any data loss, system instability, or unintended consequences resulting from the code you write or execute.</li>
                  <li>You must not attempt to use the execution environment for cryptocurrency mining, denial-of-service attacks, or any non-educational computational tasks.</li>
                </ul>
              </section>

              <section id="termination" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Ban className="text-emerald-600" size={24} />
                  7. Termination
                </h2>
                <p>
                  We may terminate or suspend your account and access to the Service immediately, without prior notice or liability, for any reason, including if you breach these Terms. Upon termination, your right to use the Service will cease immediately, and we may delete your account and all associated data, subject to our Privacy Policy.
                </p>
              </section>

              <section id="disclaimer" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <AlertTriangle className="text-emerald-600" size={24} />
                  8. Disclaimers
                </h2>
                <p>
                  THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. WE MAKE NO WARRANTIES, EXPRESS OR IMPLIED, REGARDING THE SERVICE, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
                </p>
                <p className="mt-4">
                  WE DO NOT GUARANTEE THAT THE SERVICE WILL BE UNINTERRUPTED, SECURE, OR ERROR-FREE, NOR DO WE GUARANTEE ANY SPECIFIC LEARNING OUTCOMES, CERTIFICATIONS, OR EMPLOYMENT RESULTS FROM USING THE PLATFORM.
                </p>
              </section>

              <section id="liability" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Scale className="text-emerald-600" size={24} />
                  9. Limitation of Liability
                </h2>
                <p>
                  TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL PYLEARN, ITS DIRECTORS, EMPLOYEES, PARTNERS, OR SUPPLIERS BE LIABLE FOR ANY INDIRECT, PUNITIVE, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR EXEMPLARY DAMAGES, INCLUDING WITHOUT LIMITATION DAMAGES FOR LOSS OF PROFITS, GOODWILL, USE, DATA, OR OTHER INTANGIBLE LOSSES, ARISING OUT OF OR RELATING TO YOUR USE OF, OR INABILITY TO USE, THE SERVICE.
                </p>
              </section>

              <section id="governing-law" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Scale className="text-emerald-600" size={24} />
                  10. Governing Law
                </h2>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which PyLearn is registered, without regard to its conflict of law provisions. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts located in that jurisdiction.
                </p>
              </section>

              <section id="contact" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Mail className="text-emerald-600" size={24} />
                  11. Contact Information
                </h2>
                <p>
                  If you have any questions or concerns about these Terms of Service, please contact us at:
                </p>
                <div className="mt-4 rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <p className="font-semibold text-slate-900">PyLearn Legal Team</p>
                  <p className="text-sm text-slate-600">Email: <a href="mailto:legal@pylearn.dev" className="text-emerald-600 hover:underline">legal@pylearn.dev</a></p>
                  <p className="text-sm text-slate-600">Address: 123 Innovation Drive, Tech City, TC 90210</p>
                </div>
              </section>

            </div>
          </article>
        </div>
      </div>
    </div>
  );
}