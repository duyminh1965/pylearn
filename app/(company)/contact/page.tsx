"use client";

import { useState } from "react";
import Link from "next/link";
import {  
  Mail, Send, CheckCircle2, AlertCircle, 
  Clock, Users, HelpCircle, ArrowRight, Loader2,
  ArrowLeft, Copy, Check
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "general",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit1 = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      // 1. Real API Call
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      // 2. Handle Response
      if (!response.ok) {
        throw new Error(data.error || "Failed to send message. Please try again.");
      }

      // 3. Success State
      setStatus("success");
      setFormData({ name: "", email: "", subject: "general", message: "" });
      
      // Scroll to top of form to see success message
      window.scrollTo({ top: 0, behavior: "smooth" });
      
    } catch (err) {
      // 4. Error State
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      // Real API Call to save to database
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message. Please try again.");
      }

      // Success State
      setStatus("success");
      setFormData({ name: "", email: "", subject: "general", message: "" });
      
      // Scroll to top of form to see success message
      window.scrollTo({ top: 0, behavior: "smooth" });
      
    } catch (err) {
      // Error State
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("support@pylearn.dev");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const faqs = [
    {
      q: "How do I reset my password?",
      a: "You can reset your password by going to the Settings page and selecting 'Change Password'. If you're locked out, use the 'Forgot Password' link on the login page."
    },
    {
      q: "Can I switch between learning tracks?",
      a: "Absolutely! You can access the Beginner, Intermediate, and Advanced tracks at any time from your Dashboard or the main navigation menu."
    },
    {
      q: "Is the Assessment Workshop free?",
      a: "Yes, all coding challenges, projects, and assessment features are completely free to use for all registered users."
    },
    {
      q: "Do you offer team or enterprise accounts?",
      a: "Yes! We offer discounted team plans for schools, bootcamps, and companies. Please select 'Partnership & Collaboration' in the form to get in touch with our sales team."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Hero Section */}
      <div className="bg-slate-900 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-125 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8 relative z-10">
          <Link 
            href="/" 
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Get in touch
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            Have a question, found a bug, or want to partner with us? We're here to help and usually reply within 24 hours.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex-1">
        <div className="grid gap-12 lg:grid-cols-3">
          
          {/* Left Column: Contact Info & FAQ */}
          <div className="space-y-8 lg:col-span-1">
            
            {/* Contact Methods */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">Other ways to reach us</h2>
              <div className="mt-6 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                    <Mail size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-slate-900">Email Support</h3>
                    <p className="mt-1 text-sm text-slate-500">For detailed inquiries and account issues.</p>
                    <button 
                      onClick={copyEmail}
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
                    >
                      {copiedEmail ? (
                        <><Check size={14} className="text-emerald-600" /> Copied!</>
                      ) : (
                        <><Copy size={14} /> support@pylearn.dev</>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                    <Users size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">Community Discord</h3>
                    <p className="mt-1 text-sm text-slate-500">Get help from fellow learners and mentors.</p>
                    <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-sm font-medium text-violet-600 hover:text-violet-700 transition-colors">
                      Join the server →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">Response Time</h3>
                    <p className="mt-1 text-sm text-slate-500">We typically respond to all messages within 1 business day.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mini FAQ */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle size={20} className="text-slate-500" />
                <h2 className="text-lg font-bold text-slate-900">Frequently Asked</h2>
              </div>
              <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <div key={i} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                    <h3 className="text-sm font-semibold text-slate-900">{faq.q}</h3>
                    <p className="mt-1 text-sm text-slate-500 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
              <Link href="/docs" className="mt-6 flex items-center gap-1 text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                View full documentation <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-xl font-bold text-slate-900">Send us a message</h2>
              <p className="mt-1 text-sm text-slate-500">Fill out the form below and we'll get back to you shortly.</p>

              {status === "success" ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-emerald-900">Message sent successfully!</h3>
                  <p className="mt-2 text-sm text-emerald-700 max-w-md mx-auto">
                    Thanks for reaching out. We've received your message and will reply to <span className="font-semibold">your email</span> soon.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {status === "error" && (
                    <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                      <AlertCircle size={18} className="mt-0.5 shrink-0" />
                      <p>{errorMessage}</p>
                    </div>
                  )}

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-slate-700">
                        Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-700">
                        Email <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                        placeholder="jane@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="mb-1.5 block text-sm font-semibold text-slate-700">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2364748b%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-size-[12px] bg-position-[right_12px_center] bg-no-repeat pr-10"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="technical">Technical Issue / Bug</option>
                      <option value="account">Account & Billing</option>
                      <option value="partnership">Partnership & Collaboration</option>
                      <option value="feedback">Feature Request / Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-slate-700">
                      Message <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      maxLength={500}
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-y"
                      placeholder="How can we help you?"
                    />
                    <div className="mt-1.5 flex justify-between text-xs text-slate-400">
                      <span>Please provide as much detail as possible.</span>
                      <span className={formData.message.length > 450 ? "text-amber-600 font-medium" : ""}>
                        {formData.message.length}/500
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end pt-2">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70 shadow-sm shadow-emerald-200"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}