import Link from "next/link";
import {
  ArrowLeft, Heart, MessageSquare, Code2, Users, Shield, AlertTriangle,
  CheckCircle2, XCircle, Lightbulb, Target, Award, Eye, Flag,
  BookOpen, Zap, Trophy, HelpCircle, Mail, ExternalLink,
} from "lucide-react";

export default function CommunityGuidelinesPage() {
  const lastUpdated = "December 10, 2026";

  const sections = [
    { id: "welcome", title: "Welcome to Our Community", icon: <Heart size={16} /> },
    { id: "principles", title: "Core Principles", icon: <Target size={16} /> },
    { id: "posting", title: "Posting Guidelines", icon: <MessageSquare size={16} /> },
    { id: "commenting", title: "Commenting & Replying", icon: <Users size={16} /> },
    { id: "code-sharing", title: "Code Sharing Etiquette", icon: <Code2 size={16} /> },
    { id: "prohibited", title: "Prohibited Content", icon: <XCircle size={16} /> },
    { id: "enforcement", title: "Enforcement & Moderation", icon: <Shield size={16} /> },
    { id: "reporting", title: "Reporting Violations", icon: <Flag size={16} /> },
    { id: "contact", title: "Contact & Support", icon: <Mail size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/community" 
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Forum
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Community Guidelines</h1>
          <p className="mt-2 text-sm text-slate-500">Last updated: {lastUpdated}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          
          {/* Sticky Table of Contents */}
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
          <article className="space-y-8">
            
            {/* Welcome Section */}
            <section id="welcome" className="scroll-mt-24 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Heart size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Welcome to the PyLearn Community</h2>
                  <p className="text-slate-700 leading-relaxed">
                    We're thrilled to have you here! PyLearn is more than just a learning platform — it's a vibrant community of Python enthusiasts at every skill level, from beginners writing their first <code className="rounded bg-emerald-100 px-1.5 py-0.5 text-sm font-semibold text-emerald-700">print("Hello, World!")</code> to advanced developers optimizing C-extensions.
                  </p>
                  <p className="mt-4 text-slate-700 leading-relaxed">
                    These guidelines exist to ensure our community remains a safe, supportive, and productive space where everyone can learn, share, and grow together. By participating in our forums, you agree to follow these rules and contribute positively to the community.
                  </p>
                </div>
              </div>
            </section>

            {/* Core Principles */}
            <section id="principles" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-900 mb-6">
                <Target className="text-emerald-600" size={28} />
                Core Principles
              </h2>
              <p className="text-slate-700 mb-6">
                Everything we do in this community is guided by four core principles:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    icon: <Heart className="text-rose-600" size={24} />,
                    title: "Be Respectful",
                    description: "Treat everyone with dignity and kindness. We're all here to learn, and everyone's journey is different.",
                    color: "rose"
                  },
                  {
                    icon: <Lightbulb className="text-amber-600" size={24} />,
                    title: "Be Constructive",
                    description: "Offer helpful feedback, share knowledge generously, and focus on solutions rather than problems.",
                    color: "amber"
                  },
                  {
                    icon: <Shield className="text-blue-600" size={24} />,
                    title: "Be Safe",
                    description: "Keep the community free from harassment, hate speech, and harmful content. Protect yourself and others.",
                    color: "blue"
                  },
                  {
                    icon: <Award className="text-violet-600" size={24} />,
                    title: "Be Authentic",
                    description: "Be yourself. Share your genuine experiences, struggles, and successes. Vulnerability builds connection.",
                    color: "violet"
                  },
                ].map((principle, i) => (
                  <div key={i} className={`rounded-xl border p-5 ${
                    principle.color === "rose" ? "border-rose-200 bg-rose-50/30" :
                    principle.color === "amber" ? "border-amber-200 bg-amber-50/30" :
                    principle.color === "blue" ? "border-blue-200 bg-blue-50/30" :
                    "border-violet-200 bg-violet-50/30"
                  }`}>
                    <div className="mb-3">{principle.icon}</div>
                    <h3 className="font-bold text-slate-900 mb-2">{principle.title}</h3>
                    <p className="text-sm text-slate-700">{principle.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Posting Guidelines */}
            <section id="posting" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-900 mb-6">
                <MessageSquare className="text-emerald-600" size={28} />
                Posting Guidelines
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-emerald-600" />
                    Do This
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span><strong>Search first:</strong> Check if your question has already been asked and answered.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span><strong>Be specific:</strong> Provide clear titles and detailed descriptions of your problem or topic.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span><strong>Include context:</strong> Share relevant code, error messages, and what you've already tried.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span><strong>Choose the right category:</strong> Post in the most appropriate category (Help, Projects, Tips, etc.).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span><strong>Use proper formatting:</strong> Format code blocks, use Markdown, and make your post readable.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span><strong>Add relevant tags:</strong> Use up to 5 tags to help others find your post.</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <XCircle size={18} className="text-rose-600" />
                    Avoid This
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <XCircle size={16} className="text-rose-500 mt-0.5 shrink-0" />
                      <span><strong>Don't post duplicates:</strong> If your question exists, upvote it or add to the discussion instead.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle size={16} className="text-rose-500 mt-0.5 shrink-0" />
                      <span><strong>Don't be vague:</strong> "My code doesn't work" without details won't get helpful responses.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle size={16} className="text-rose-500 mt-0.5 shrink-0" />
                      <span><strong>Don't spam:</strong> Avoid posting the same content multiple times or across categories.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle size={16} className="text-rose-500 mt-0.5 shrink-0" />
                      <span><strong>Don't ask for complete solutions:</strong> Show effort and ask for guidance, not full answers.</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                  <div className="flex items-start gap-3">
                    <Lightbulb size={20} className="text-blue-600 shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-900">
                      <strong>Pro tip:</strong> A well-written post includes: (1) a clear title, (2) what you're trying to accomplish, (3) what you've tried, (4) relevant code, and (5) specific error messages or unexpected behavior.
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Commenting & Replying */}
            <section id="commenting" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-900 mb-6">
                <Users className="text-emerald-600" size={28} />
                Commenting & Replying
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">How to Help Others</h3>
                  <ul className="space-y-3 text-slate-700">
                    <li className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 font-bold text-sm">1</div>
                      <div>
                        <strong>Guide, don't give away:</strong> Help people learn by explaining concepts and pointing them in the right direction, rather than just providing complete solutions.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 font-bold text-sm">2</div>
                      <div>
                        <strong>Be patient:</strong> Remember that everyone was a beginner once. Answer questions with empathy and clarity.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 font-bold text-sm">3</div>
                      <div>
                        <strong>Provide context:</strong> When sharing code or solutions, explain why it works and what the key concepts are.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 font-bold text-sm">4</div>
                      <div>
                        <strong>Link to resources:</strong> Share links to documentation, tutorials, or other helpful resources when relevant.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 font-bold text-sm">5</div>
                      <div>
                        <strong>Mark helpful answers:</strong> If someone's comment solves your problem, upvote it and mark it as the accepted answer.
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-sm text-amber-900">
                      <strong>Academic integrity:</strong> If you're helping someone with a course assignment, guide them toward understanding rather than providing direct answers. The goal is learning, not just completion.
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Code Sharing Etiquette */}
            <section id="code-sharing" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-900 mb-6">
                <Code2 className="text-emerald-600" size={28} />
                Code Sharing Etiquette
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">Best Practices for Sharing Code</h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span><strong>Format properly:</strong> Use code blocks with syntax highlighting (triple backticks + language name).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span><strong>Keep it minimal:</strong> Share only the relevant code, not entire files. Remove sensitive data, API keys, or personal information.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span><strong>Add comments:</strong> Explain what your code does, especially complex or non-obvious parts.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span><strong>Test before sharing:</strong> Make sure your code works and doesn't contain obvious errors.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span><strong>Respect licenses:</strong> If sharing code from other sources, respect the original license and give proper attribution.</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl bg-slate-900 p-4 text-slate-100">
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-300">Example: Good Code Block</div>
                  <pre className="text-sm font-mono overflow-x-auto">
{`\`\`\`python
# This function calculates the factorial of a number
def factorial(n):
    """Calculate n! using recursion."""
    if n <= 1:
        return 1
    return n * factorial(n - 1)

# Example usage
result = factorial(5)  # Returns 120
print(f"5! = {result}")
\`\`\``}
                  </pre>
                </div>
              </div>
            </section>

            {/* Prohibited Content */}
            <section id="prohibited" className="scroll-mt-24 rounded-2xl border border-rose-200 bg-rose-50/50 p-6 md:p-8">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-rose-900 mb-6">
                <XCircle className="text-rose-600" size={28} />
                Prohibited Content
              </h2>
              <p className="text-rose-900 mb-6">
                The following content is strictly prohibited and will result in immediate removal and potential account suspension:
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    title: "Harassment & Hate Speech",
                    items: [
                      "Personal attacks, bullying, or intimidation",
                      "Discriminatory language based on race, gender, religion, etc.",
                      "Threats of violence or harm",
                      "Doxing or sharing personal information",
                    ]
                  },
                  {
                    title: "Spam & Self-Promotion",
                    items: [
                      "Excessive self-promotion or advertising",
                      "Posting the same content repeatedly",
                      "Irrelevant links or affiliate marketing",
                      "Cryptocurrency scams or get-rich-quick schemes",
                    ]
                  },
                  {
                    title: "Malicious Content",
                    items: [
                      "Malware, viruses, or harmful scripts",
                      "Attempts to exploit platform vulnerabilities",
                      "Phishing links or deceptive content",
                      "Instructions for illegal activities",
                    ]
                  },
                  {
                    title: "Academic Dishonesty",
                    items: [
                      "Sharing complete solutions to active assignments",
                      "Plagiarism or claiming others' work as your own",
                      "Facilitating cheating or exam fraud",
                      "Selling or trading academic work",
                    ]
                  },
                ].map((category, i) => (
                  <div key={i} className="rounded-xl border border-rose-200 bg-white p-4">
                    <h3 className="font-bold text-rose-900 mb-3">{category.title}</h3>
                    <ul className="space-y-2">
                      {category.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-rose-800">
                          <XCircle size={14} className="text-rose-500 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Enforcement & Moderation */}
            <section id="enforcement" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-900 mb-6">
                <Shield className="text-emerald-600" size={28} />
                Enforcement & Moderation
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">Moderation Actions</h3>
                  <p className="text-slate-700 mb-4">
                    Our moderation team reviews reported content and takes appropriate action based on the severity and frequency of violations:
                  </p>
                  <div className="space-y-3">
                    {[
                      {
                        level: "Warning",
                        description: "First minor violation. Content removed, user notified.",
                        color: "amber"
                      },
                      {
                        level: "Temporary Suspension",
                        description: "Repeated or moderate violations. Account suspended for 7-30 days.",
                        color: "orange"
                      },
                      {
                        level: "Permanent Ban",
                        description: "Severe violations or continued misconduct. Account permanently removed.",
                        color: "rose"
                      },
                    ].map((action, i) => (
                      <div key={i} className={`flex items-start gap-4 rounded-xl border p-4 ${
                        action.color === "amber" ? "border-amber-200 bg-amber-50" :
                        action.color === "orange" ? "border-orange-200 bg-orange-50" :
                        "border-rose-200 bg-rose-50"
                      }`}>
                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-bold text-white ${
                          action.color === "amber" ? "bg-amber-500" :
                          action.color === "orange" ? "bg-orange-500" :
                          "bg-rose-500"
                        }`}>
                          {i + 1}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{action.level}</h4>
                          <p className="text-sm text-slate-700">{action.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                  <div className="flex items-start gap-3">
                    <Eye size={20} className="text-blue-600 shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-900">
                      <strong>Note:</strong> Moderation decisions are final. However, you can appeal permanent bans by contacting our support team with a detailed explanation.
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Reporting Violations */}
            <section id="reporting" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-900 mb-6">
                <Flag className="text-emerald-600" size={28} />
                Reporting Violations
              </h2>

              <div className="space-y-6">
                <p className="text-slate-700">
                  If you encounter content that violates these guidelines, please report it immediately:
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 font-bold">1</div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Use the Report Button</h4>
                      <p className="text-sm text-slate-700">Click the "Report" button on any post or comment. Select the appropriate reason and provide additional context if needed.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 font-bold">2</div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Email Moderation Team</h4>
                      <p className="text-sm text-slate-700">For urgent matters or if the report button isn't available, email <a href="mailto:moderation@pylearn.dev" className="text-emerald-600 hover:underline font-semibold">moderation@pylearn.dev</a> with a link to the content.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 font-bold">3</div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">What Happens Next</h4>
                      <p className="text-sm text-slate-700">Our team reviews all reports within 24-48 hours. You'll receive an email notification about the outcome.</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-sm text-amber-900">
                      <strong>Don't engage:</strong> If you see problematic content, report it instead of responding. Engaging can escalate the situation and make moderation more difficult.
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact & Support */}
            <section id="contact" className="scroll-mt-24 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 md:p-8">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-900 mb-6">
                <Mail className="text-emerald-600" size={28} />
                Contact & Support
              </h2>

              <p className="text-slate-700 mb-6">
                Have questions about these guidelines or need help with a specific situation? We're here to help:
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <HelpCircle size={18} className="text-emerald-600" />
                    <h3 className="font-bold text-slate-900">General Questions</h3>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">For questions about the guidelines or community policies.</p>
                  <a href="mailto:community@pylearn.dev" className="text-sm font-semibold text-emerald-600 hover:underline flex items-center gap-1">
                    community@pylearn.dev <ExternalLink size={12} />
                  </a>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Flag size={18} className="text-rose-600" />
                    <h3 className="font-bold text-slate-900">Report Urgent Issues</h3>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">For harassment, threats, or other urgent safety concerns.</p>
                  <a href="mailto:moderation@pylearn.dev" className="text-sm font-semibold text-rose-600 hover:underline flex items-center gap-1">
                    moderation@pylearn.dev <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-white border border-emerald-200 p-4">
                <div className="flex items-start gap-3">
                  <Heart size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-sm text-slate-700">
                    <strong>Thank you for being part of our community!</strong> Your contributions make PyLearn a better place for everyone. Together, we're building a supportive environment where Python learners at every level can thrive.
                  </div>
                </div>
              </div>
            </section>

          </article>
        </div>
      </div>
    </div>
  );
}