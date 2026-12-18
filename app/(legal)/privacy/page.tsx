import Link from "next/link";
import { ArrowLeft, Shield, Mail, Cookie, Database, Lock, Users, FileText } from "lucide-react";

export default function PrivacyPolicyPage() {
  const lastUpdated = "December 10, 2026";

  const sections = [
    { id: "introduction", title: "1. Introduction", icon: <FileText size={16} /> },
    { id: "collection", title: "2. Information We Collect", icon: <Database size={16} /> },
    { id: "usage", title: "3. How We Use Your Information", icon: <Users size={16} /> },
    { id: "sharing", title: "4. How We Share Your Information", icon: <Users size={16} /> },
    { id: "security", title: "5. Data Security", icon: <Lock size={16} /> },
    { id: "cookies", title: "6. Cookies & Tracking", icon: <Cookie size={16} /> },
    { id: "rights", title: "7. Your Privacy Rights", icon: <Shield size={16} /> },
    { id: "children", title: "8. Children's Privacy", icon: <Shield size={16} /> },
    { id: "changes", title: "9. Changes to This Policy", icon: <FileText size={16} /> },
    { id: "contact", title: "10. Contact Us", icon: <Mail size={16} /> },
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
          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Privacy Policy</h1>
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
                  <FileText className="text-emerald-600" size={24} />
                  1. Introduction
                </h2>
                <p>
                  Welcome to PyLearn ("we," "our," or "us"). We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <a href="/">pylearn.dev</a> and use our interactive Python learning platform (the "Service").
                </p>
                <p>
                  By accessing or using the Service, you agree to the terms of this Privacy Policy. If you do not agree with our policies and practices, please do not use our Service.
                </p>
              </section>

              <section id="collection" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Database className="text-emerald-600" size={24} />
                  2. Information We Collect
                </h2>
                <p>We collect several types of information from and about users of our Service, including:</p>
                <ul className="mt-4 space-y-2">
                  <li>
                    <strong>Personal Information:</strong> Name, email address, and password hash when you create an account or sign in.
                  </li>
                  <li>
                    <strong>Learning Progress Data:</strong> Your completed lessons, quiz scores, assessment attempts, exercise submissions, project code, and time spent on the platform. This data is used to personalize your learning experience and track your progress.
                  </li>
                  <li>
                    <strong>Usage Data:</strong> Information about how you interact with the Service, including IP address, browser type, operating system, pages viewed, and the time and date of your visits.
                  </li>
                  <li>
                    <strong>Cookies and Similar Technologies:</strong> We use session cookies (JWT) to keep you logged in and analytics cookies to understand platform usage.
                  </li>
                </ul>
              </section>

              <section id="usage" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Users className="text-emerald-600" size={24} />
                  3. How We Use Your Information
                </h2>
                <p>We use the information we collect to:</p>
                <ul className="mt-4 space-y-2">
                  <li>Provide, maintain, and improve the Service, including executing your Python code in a secure, isolated environment.</li>
                  <li>Personalize your learning experience by recommending lessons, challenges, and tracks based on your progress and stated focus topics.</li>
                  <li>Communicate with you about your account, platform updates, new features, and (if you opt-in) our newsletter.</li>
                  <li>Monitor and analyze usage trends to improve platform performance and develop new educational content.</li>
                  <li>Detect, prevent, and address technical issues, fraud, or security breaches.</li>
                </ul>
              </section>

              <section id="sharing" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Users className="text-emerald-600" size={24} />
                  4. How We Share Your Information
                </h2>
                <p>
                  We do not sell your personal information. We may share your information only in the following circumstances:
                </p>
                <ul className="mt-4 space-y-2">
                  <li>
                    <strong>Service Providers:</strong> With trusted third-party vendors who assist us in operating the platform (e.g., cloud hosting, email delivery, analytics), provided they agree to keep this information confidential.
                  </li>
                  <li>
                    <strong>Legal Requirements:</strong> If required to do so by law or in response to valid requests by public authorities (e.g., a court or government agency).
                  </li>
                  <li>
                    <strong>Business Transfers:</strong> In connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business by another company.
                  </li>
                </ul>
              </section>

              <section id="security" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Lock className="text-emerald-600" size={24} />
                  5. Data Security
                </h2>
                <p>
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encrypting data in transit (HTTPS) and hashing passwords using industry-standard algorithms (bcrypt).
                </p>
                <p className="mt-2">
                  However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your data, we cannot guarantee its absolute security.
                </p>
              </section>

              <section id="cookies" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Cookie className="text-emerald-600" size={24} />
                  6. Cookies & Tracking Technologies
                </h2>
                <p>
                  We use cookies and similar tracking technologies to track activity on our Service and hold certain information. 
                </p>
                <ul className="mt-4 space-y-2">
                  <li><strong>Essential Cookies:</strong> Required for the Service to function (e.g., maintaining your login session).</li>
                  <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with the website by collecting and reporting information anonymously.</li>
                </ul>
                <p className="mt-2">
                  You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service.
                </p>
              </section>

              <section id="rights" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Shield className="text-emerald-600" size={24} />
                  7. Your Privacy Rights
                </h2>
                <p>
                  Depending on your location, you may have certain rights regarding your personal information, including:
                </p>
                <ul className="mt-4 space-y-2">
                  <li><strong>Access:</strong> The right to request copies of your personal data.</li>
                  <li><strong>Rectification:</strong> The right to request that we correct any information you believe is inaccurate or complete information you believe is incomplete.</li>
                  <li><strong>Erasure:</strong> The right to request that we delete your personal data and account entirely (available via your <Link href="/settings">Account Settings</Link>).</li>
                  <li><strong>Restriction:</strong> The right to request that we restrict the processing of your personal data.</li>
                </ul>
                <p className="mt-2">
                  To exercise any of these rights, please contact us at <a href="mailto:privacy@pylearn.dev">privacy@pylearn.dev</a>. We will respond to your request within 30 days.
                </p>
              </section>

              <section id="children" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Shield className="text-emerald-600" size={24} />
                  8. Children's Privacy
                </h2>
                <p>
                  Our Service is not intended for individuals under the age of 13. We do not knowingly collect personally identifiable information from children under 13. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us immediately so we can take necessary actions to delete such information.
                </p>
              </section>

              <section id="changes" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <FileText className="text-emerald-600" size={24} />
                  9. Changes to This Policy
                </h2>
                <p>
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
                </p>
              </section>

              <section id="contact" className="scroll-mt-24 mb-10">
                <h2 className="flex items-center gap-2 text-2xl">
                  <Mail className="text-emerald-600" size={24} />
                  10. Contact Us
                </h2>
                <p>
                  If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at:
                </p>
                <div className="mt-4 rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <p className="font-semibold text-slate-900">PyLearn Privacy Team</p>
                  <p className="text-sm text-slate-600">Email: <a href="mailto:privacy@pylearn.dev" className="text-emerald-600 hover:underline">privacy@pylearn.dev</a></p>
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