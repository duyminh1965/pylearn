"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowRight, Building2, Users, Zap, Mail, CheckCircle2, 
  Globe, TrendingUp, MessageSquare, Loader2, Send
} from "lucide-react";

export default function PartnersPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    type: "sponsor",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitStatus("success");
    setFormState({ name: "", email: "", company: "", type: "sponsor", message: "" });
    
    // Reset status after 5 seconds
    setTimeout(() => setSubmitStatus("idle"), 5000);
  };

  const benefits = [
    {
      icon: <Users className="h-6 w-6 text-emerald-600" />,
      title: "Access Top Talent",
      description: "Connect directly with highly motivated Python developers who are actively building their skills and portfolios on our platform."
    },
    {
      icon: <Globe className="h-6 w-6 text-blue-600" />,
      title: "Brand Visibility",
      description: "Showcase your company to thousands of learners. Feature your logo, tools, and engineering blog posts across our learning tracks."
    },
    {
      icon: <Zap className="h-6 w-6 text-violet-600" />,
      title: "Custom Workshops",
      description: "Sponsor or co-create specialized learning modules that teach your company's tech stack, best practices, or open-source tools."
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-amber-600" />,
      title: "Data & Insights",
      description: "Gain anonymized insights into emerging skill trends, popular libraries, and the evolving needs of the Python community."
    }
  ];

  const partnerTypes = [
    { id: "sponsor", label: "Course Sponsor" },
    { id: "talent", label: "Talent / Hiring Partner" },
    { id: "tech", label: "Technology / Tool Partner" },
    { id: "education", label: "Educational Institution" },
    { id: "other", label: "Other" },
  ];

  const mockPartners = [
    "DataFlow Analytics", "CloudScale Inc.", "PyData Foundation", 
    "DevTools Pro", "OpenSource Labs", "TechVentures Global"
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-[#0f172a] pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-125 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-150 h-100 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative mx-auto max-w-4xl px-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 mb-6">
            <Building2 size={14} />
            <span>Partner with PyLearn</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-white">
            Grow with the next generation of <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-cyan-400">
              Python developers
            </span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-300 leading-relaxed">
            Join leading tech companies, educational institutions, and open-source foundations in shaping the future of Python education while advancing your own business goals.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#contact" 
              className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-base font-bold text-slate-950 hover:bg-emerald-400 transition-all hover:scale-[1.02]"
            >
              Become a Partner <ArrowRight size={18} />
            </a>
            <a 
              href="#benefits" 
              className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-6 py-3.5 text-base font-semibold text-white hover:bg-slate-800 transition-all"
            >
              Explore Benefits
            </a>
          </div>
        </div>
      </section>

      {/* ================= CURRENT PARTNERS ================= */}
      <section className="border-b border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-5 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-8">
            Trusted by innovative teams worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {mockPartners.map((partner, i) => (
              <div key={i} className="flex items-center gap-2 text-xl font-bold text-slate-700">
                <Building2 size={24} className="text-slate-400" />
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      <section id="benefits" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Why partner with us?</h2>
            <p className="mt-4 text-lg text-slate-600">
              We offer flexible partnership models designed to create mutual value, whether you're hiring, building tools, or supporting open source.
            </p>
 “          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, i) => (
              <div key={i} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300">
                <div className="mb-5 rounded-xl bg-slate-50 p-3 w-fit group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{benefit.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PARTNERSHIP MODELS ================= */}
      <section className="py-20 bg-slate-100">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Partnership Models</h2>
            <p className="mt-4 text-lg text-slate-600">Choose the engagement level that best fits your organization's goals.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Technology Partner",
                desc: "Integrate your developer tools, APIs, or libraries into our interactive playground and challenges.",
                features: ["Custom challenge sponsorships", "Tool integration in IDE", "Co-branded tutorials"],
                color: "blue"
              },
              {
                title: "Talent Partner",
                desc: "Get early access to top-performing learners, host hiring challenges, and showcase your engineering culture.",
                features: ["Access to anonymized top performer profiles", "Sponsored hiring challenges", "Company profile page"],
                color: "emerald",
                popular: true
              },
              {
                title: "Community Sponsor",
                desc: "Support the platform's growth and open-source mission while gaining prominent brand visibility.",
                features: ["Logo on homepage & footer", "Mention in weekly newsletter", "Discounted bulk team accounts"],
                color: "violet"
              }
            ].map((model, i) => (
              <div key={i} className={`relative rounded-2xl border bg-white p-8 shadow-sm flex flex-col ${
                model.popular ? "border-emerald-500 ring-1 ring-emerald-500" : "border-slate-200"
              }`}>
                {model.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-slate-900">{model.title}</h3>
                <p className="mt-3 text-sm text-slate-600 flex-1">{model.desc}</p>
                <ul className="mt-6 space-y-3">
                  {model.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 size={16} className={`mt-0.5 shrink-0 ${
                        model.color === "emerald" ? "text-emerald-600" : 
                        model.color === "blue" ? "text-blue-600" : "text-violet-600"
                      }`} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a 
                  href="#contact" 
                  className={`mt-8 flex items-center justify-center gap-2 w-full rounded-xl py-3 text-sm font-bold transition-colors ${
                    model.popular 
                      ? "bg-emerald-600 text-white hover:bg-emerald-700" 
                      : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                  }`}
                >
                  Inquire Now <ArrowRight size={16} />
                </a>
              </div>
             ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section id="contact" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Left: Info */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Let's build something great together</h2>
              <p className="mt-4 text-lg text-slate-600">
                Fill out the form and our partnerships team will get back to you within 2 business days to discuss how we can collaborate.
              </p>
              
              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Email us directly</h4>
                    <p className="text-sm text-slate-600 mt-1">
                      For immediate inquiries, reach out to <a href="mailto:partners@pylearn.dev" className="text-emerald-700 hover:underline font-medium">partners@pylearn.dev</a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Existing Partner?</h4>
                    <p className="text-sm text-slate-600 mt-1">
                      Log in to your <Link href="/partner-portal" className="text-blue-700 hover:underline font-medium">Partner Portal</Link> to access resources, analytics, and support.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
              {submitStatus === "success" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Message Sent!</h3>
                  <p className="mt-2 text-sm text-slate-600 max-w-sm">
                    Thank you for your interest in partnering with PyLearn. We'll be in touch shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-slate-700">Full Name *</label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={e => setFormState({...formState, name: e.target.value})}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-700">Work Email *</label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={e => setFormState({...formState, email: e.target.value})}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                        placeholder="jane@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="company" className="mb-1.5 block text-sm font-semibold text-slate-700">Company *</label>
                      <input
                        id="company"
                        type="text"
                        required
                        value={formState.company}
                        onChange={e => setFormState({...formState, company: e.target.value})}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                        placeholder="Acme Corp"
                      />
                    </div>
                    <div>
                      <label htmlFor="type" className="mb-1.5 block text-sm font-semibold text-slate-700">Partnership Interest *</label>
                      <select
                        id="type"
                        value={formState.type}
                        onChange={e => setFormState({...formState, type: e.target.value})}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      >
                        {partnerTypes.map(t => (
                          <option key={t.id} value={t.id}>{t.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-slate-700">How can we collaborate? *</label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={formState.message}
                      onChange={e => setFormState({...formState, message: e.target.value})}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-none"
                      placeholder="Tell us about your goals and how you envision working together..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
                  >
                    {isSubmitting ? (
                      <><Loader2 size={16} className="animate-spin" /> Sending...</>
                    ) : (
                      <><Send size={16} /> Send Partnership Inquiry</>
                    )}
                  </button>
                  
                  <p className="text-center text-xs text-slate-500">
                    By submitting this form, you agree to our <Link href="/privacy" className="underline hover:text-slate-700">Privacy Policy</Link>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}