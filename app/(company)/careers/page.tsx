"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Briefcase, MapPin, Globe, ArrowRight, CheckCircle2, 
  Heart, Zap, BookOpen, Monitor, Coffee, Users, Send
} from "lucide-react";

type Department = "All" | "Engineering" | "Content" | "Design" | "Marketing";

interface Job {
  id: string;
  title: string;
  department: Department;
  location: string;
  type: "Full-time" | "Contract" | "Part-time";
  description: string;
}

const JOBS: Job[] = [
  {
    id: "1",
    title: "Senior Frontend Engineer",
    department: "Engineering",
    location: "Remote (Worldwide)",
    type: "Full-time",
    description: "Lead the development of our interactive in-browser Python playground and dashboard experiences using Next.js and TypeScript."
  },
  {
    id: "2",
    title: "Python Curriculum Developer",
    department: "Content",
    location: "Remote (US/EU)",
    type: "Full-time",
    description: "Design and write engaging, bite-sized Python lessons, coding challenges, and real-world projects for our Intermediate and Advanced tracks."
  },
  {
    id: "3",
    title: "Developer Advocate",
    department: "Marketing",
    location: "Remote (Worldwide)",
    type: "Full-time",
    description: "Represent PyLearn in the community. Create tutorials, speak at conferences, and gather feedback to shape our product roadmap."
  },
  {
    id: "4",
    title: "UI/UX Designer",
    department: "Design",
    location: "Remote (Americas)",
    type: "Contract",
    description: "Refine our learning interface, design new gamification elements, and ensure a world-class, accessible experience for all learners."
  },
  {
    id: "5",
    title: "Backend Engineer (Python/Go)",
    department: "Engineering",
    location: "Remote (Worldwide)",
    type: "Full-time",
    description: "Build and scale our secure, isolated code execution sandbox and assessment grading pipeline."
  }
];

const BENEFITS = [
  { icon: <Globe size={24} />, title: "Remote-First", desc: "Work from anywhere in the world. We care about your output, not your timezone." },
  { icon: <BookOpen size={24} />, title: "Learning Stipend", desc: "$1,500/year for courses, books, conferences, or anything that helps you grow." },
  { icon: <Heart size={24} />, title: "Health & Wellness", desc: "Comprehensive health, dental, and vision coverage, plus a monthly wellness allowance." },
  { icon: <Monitor size={24} />, title: "Top-Tier Equipment", desc: "Choose your own setup. We provide a $2,000 budget for your ideal workstation." },
  { icon: <Coffee size={24} />, title: "Flexible PTO", desc: "Take the time you need to recharge. We mandate a minimum of 3 weeks off per year." },
  { icon: <Zap size={24} />, title: "Equity Package", desc: "Own a piece of what you build. All full-time employees receive meaningful stock options." },
];

const HIRING_STEPS = [
  { step: "01", title: "Application Review", desc: "Our team reviews your resume and portfolio. We aim to respond within 5 business days." },
  { step: "02", title: "Intro Call", desc: "A 30-minute chat with our Talent team to discuss your background, goals, and the role." },
  { step: "03", title: "Skills Assessment", desc: "A practical, take-home task relevant to the role. No whiteboard LeetCode grilling." },
  { step: "04", title: "Final Interview", desc: "Meet the team you'll be working with. We discuss the task, culture fit, and answer your questions." },
];

export default function CareersPage() {
  const [filter, setFilter] = useState<Department>("All");

  const filteredJobs = filter === "All" ? JOBS : JOBS.filter(job => job.department === filter);
  const departments: Department[] = ["All", "Engineering", "Content", "Design", "Marketing"];

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-[#0f172a] pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-125 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-150 h-100 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 mb-6">
            <Users size={12} />
            <span>We're hiring!</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white">
            Build the future of <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-cyan-400">
              Python education.
            </span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Join a passionate team on a mission to make world-class programming education accessible, interactive, and fun for everyone.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#open-roles" className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-base font-bold text-slate-950 hover:bg-emerald-400 transition-all hover:scale-[1.02]">
              View Open Roles <ArrowRight size={18} />
            </a>
            <Link href="/" className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-6 py-3.5 text-base font-semibold text-white hover:bg-slate-800 transition-all">
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Why you'll love working here</h2>
            <p className="mt-4 text-lg text-slate-600">We believe that to build a great product for learners, we must first take great care of our team.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((benefit, i) => (
              <div key={i} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= OPEN ROLES ================= */}
      <section id="open-roles" className="py-20 bg-slate-100">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Open Positions</h2>
            <p className="mt-4 text-lg text-slate-600">Find your perfect role and help us scale our impact.</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setFilter(dept)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  filter === dept
                    ? "bg-slate-900 text-white shadow-md"
                    : "bg-white text-slate-600 hover:bg-slate-200 border border-slate-200"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Job List */}
          <div className="space-y-4">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <div 
                  key={job.id} 
                  className="group flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                        {job.title}
                      </h3>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                        {job.department}
                      </span>
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                        {job.type}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mb-3">{job.description}</p>
                    <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} /> {job.location}
                      </span>
                    </div>
                  </div>
                  <div className="flex md:flex-col items-center md:items-end gap-3 md:gap-2 shrink-0">
                    <button className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-600 transition-colors">
                      Apply Now <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 rounded-2xl border border-dashed border-slate-300 bg-white">
                <Briefcase size={32} className="mx-auto text-slate-400 mb-3" />
                <p className="text-slate-600 font-medium">No open roles in this department right now.</p>
                <button onClick={() => setFilter("All")} className="mt-2 text-sm font-semibold text-emerald-600 hover:underline">
                  View all positions
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= HIRING PROCESS ================= */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Our Hiring Process</h2>
            <p className="mt-4 text-lg text-slate-600">Transparent, respectful, and designed to give you a true feel for what it's like to work here.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-0.5 bg-slate-200 -z-10" />
            
            {HIRING_STEPS.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white border-2 border-emerald-500 text-xl font-bold text-emerald-700 shadow-sm">
                  {step.step}
                </div>
                <h3 className="mt-6 text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= GENERAL APPLICATION CTA ================= */}
      <section className="py-20 bg-[#0f172a] text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 mb-6">
            <Send size={28} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">Don't see the right role?</h2>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            We're always on the lookout for exceptional talent. Send us your resume and a brief note about what you'd love to build, and we'll keep you in mind for future openings.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="mailto:careers@pylearn.dev?subject=General%20Application" 
              className="flex items-center gap-2 rounded-xl bg-emerald-500 px-8 py-3.5 text-base font-bold text-slate-950 hover:bg-emerald-400 transition-all"
            >
              Email Our Team <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}