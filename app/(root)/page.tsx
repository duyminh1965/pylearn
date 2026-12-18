"use client";

import Link from "next/link";
import { 
  Code2, Terminal, BookOpen, Trophy, Zap, CheckCircle2, 
  ChevronRight, Play, Star, Users, Layers, ArrowRight 
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen rounded-3xl bg-slate-50 border border-violet-100 text-slate-900 font-sans">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden rounded-t-3xl bg-[#0f172a] pt-16 pb-4 md:pt-16 md:pb-4">
        {/* Background decorative blobs */}
        <div className="absolute  top-0 left-1/2 -translate-x-1/2 w-200 h-125 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-150 h-100 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              <Star size={12} fill="currentColor" />
              <span>The #1 Interactive Python Platform</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white">
              Master Python, <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-cyan-400">
                From Zero to Architect.
              </span>
            </h1>
            <p className="max-w-lg text-lg text-slate-300 leading-relaxed">
              An interactive, project-driven platform to learn Python. Write code in your browser, tackle real-world challenges, and track your progress—all without installing a thing.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/courses/beginner" className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-base font-bold text-slate-950 hover:bg-emerald-400 transition-all hover:scale-[1.02]">
                Start Learning for Free <ArrowRight size={18} />
              </Link>
              <Link href="#curriculum" className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-6 py-3.5 text-base font-semibold text-white hover:bg-slate-800 transition-all">
                View Curriculum
              </Link>
            </div>
            <div className="flex items-center gap-4 pt-4 text-sm text-slate-400">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-[#0f172a] bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
                    {String.fromCharCode(64+i)}
                  </div>
                ))}
              </div>
              <p>Trusted by <span className="font-bold text-white">10,000+</span> learners</p>
            </div>
          </div>

          {/* Hero Code Window Mockup */}
          <div className="relative rounded-2xl border border-slate-700 bg-[#1e1e2e] shadow-2xl shadow-emerald-900/20 overflow-hidden">
            <div className="flex items-center gap-2 border-b border-slate-700/50 px-4 py-3 bg-[#181825]">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-rose-500" />
                <div className="h-3 w-3 rounded-full bg-amber-500" />
                <div className="h-3 w-3 rounded-full bg-emerald-500" />
              </div>
              <span className="ml-2 text-xs text-slate-400 font-mono">main.py</span>
            </div>
            <div className="p-6 font-mono text-sm leading-6">
              <div className="text-slate-400"># Welcome to PyLearn</div>
              <div><span className="text-purple-400">def</span> <span className="text-yellow-300">greet</span>(<span className="text-orange-300">name</span>):</div>
              <div className="pl-4"><span className="text-purple-400">return</span> <span className="text-green-400">f"Hello, &#123;name&#125;! Ready to code?"</span></div>
              <div className="mt-4"><span className="text-slate-500"># Run this in your browser</span></div>
              <div><span className="text-blue-400">print</span>(<span className="text-yellow-300">greet</span>(<span className="text-green-400">"Developer"</span>))</div>
            </div>
            <div className="border-t border-slate-700/50 bg-[#11111b] px-4 py-3 flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <Terminal size={12} /> Console
              </span>
              <span className="text-xs text-slate-500">Python 3.11</span>
            </div>
            <div className="px-4 pb-4 font-mono text-sm text-emerald-300">
              &gt; Hello, Developer! Ready to code?
            </div>
          </div>
        </div>
        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#f8fafc"/>
          </svg>
        </div>
      </section>

      {/* ================= STATS BAR ================= */}
      <section className="bg-slate-50 py-10 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-5 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: Users, value: "10,000+", label: "Active Learners" },
            { icon: BookOpen, value: "500+", label: "Interactive Exercises" },
            { icon: Layers, value: "3", label: "Structured Paths" },
            { icon: Trophy, value: "100%", label: "In-Browser Execution" },
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <stat.icon className="mx-auto h-6 w-6 text-emerald-600" />
              <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section id="features" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Everything you need to become a Python pro</h2>
            <p className="mt-4 text-lg text-slate-600">Stop watching endless tutorials. Start writing, testing, and deploying real Python code from day one.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Code2 className="h-8 w-8 text-emerald-600" />,
                title: "In-Browser IDE",
                desc: "No setup required. Our Monaco-powered editor and isolated Python runner let you execute code instantly in your browser."
              },
              {
                icon: <Zap className="h-8 w-8 text-amber-500" />,
                title: "Adaptive Hint System",
                desc: "Stuck on a problem? Our progressive hint ladder guides you to the solution without just giving you the answer."
              },
              {
                icon: <CheckCircle2 className="h-8 w-8 text-violet-600" />,
                title: "Hidden Test Suites",
                desc: "Submit your solutions to rigorous, hidden acceptance tests. Get instant, detailed feedback on edge cases and performance."
              }
            ].map((feature, i) => (
              <div key={i} className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300">
                <div className="mb-5 rounded-xl bg-slate-50 p-3 w-fit group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CURRICULUM PREVIEW ================= */}
      <section id="curriculum" className="py-20 bg-slate-100">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">A clear path for every skill level</h2>
            <p className="mt-4 text-lg text-slate-600">Whether you're writing your first `print()` statement or optimizing C-extensions, we have a track for you.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Beginner */}
            <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-200 p-6 flex flex-col hover:shadow-lg transition-shadow">
              <div className="absolute top-0 right-0 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-bl-xl">START HERE</div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Beginner</h3>
              <p className="mt-2 text-sm text-slate-600 flex-1">Master the fundamentals: variables, loops, functions, lists, and basic OOP. Build a strong foundation.</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500"/> 13 Core Lessons</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500"/> Interactive Quizzes</li>
              </ul>
              <Link href="/courses/beginner" className="mt-6 flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-colors">
                Start Beginner Track <ChevronRight size={16} />
              </Link>
            </div>

            {/* Intermediate */}
            <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-200 p-6 flex flex-col hover:shadow-lg transition-shadow">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Layers size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Intermediate</h3>
              <p className="mt-2 text-sm text-slate-600 flex-1">Bridge the gap to mastery. Learn decorators, generators, type hinting, and real-world data handling.</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-500"/> Advanced OOP Patterns</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-500"/> API & JSON Integration</li>
              </ul>
              <Link href="/courses/intermediate" className="mt-6 flex items-center justify-center gap-2 w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white hover:bg-blue-700 transition-colors">
                Start Intermediate Track <ChevronRight size={16} />
              </Link>
            </div>

            {/* Advanced */}
            <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-200 p-6 flex flex-col hover:shadow-lg transition-shadow">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Advanced</h3>
              <p className="mt-2 text-sm text-slate-600 flex-1">Deep dive into Python's internals: asyncio, metaclasses, C-extensions, and performance profiling.</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-violet-500"/> Concurrency & GIL</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-violet-500"/> Metaprogramming</li>
              </ul>
              <Link href="/courses/advanced" className="mt-6 flex items-center justify-center gap-2 w-full rounded-xl bg-violet-600 py-3 text-sm font-bold text-white hover:bg-violet-700 transition-colors">
                Start Advanced Track <ChevronRight size={16} />
              </Link>
            </div>
          </div>
            </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section id="how-it-works" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Learn by doing, not just watching</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-200 -z-10" />
            
            {[
              { step: "01", title: "Learn the Concept", desc: "Read bite-sized, interactive lessons with clear code examples and key takeaways." },
              { step: "02", title: "Practice in Playground", desc: "Experiment freely in the built-in code editor. Test your ideas instantly." },
              { step: "03", title: "Pass the Assessment", desc: "Submit your solution to hidden test cases. Earn points and track your mastery." }
            ].map((item, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-slate-900 text-xl font-bold text-white shadow-lg ring-4 ring-slate-50">
                  {item.step}
                </div>
                <h3 className="mt-6 text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-slate-600 max-w-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-5 bg-[#0f172a] rounded-b-3xl text-white">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="text-3xl md:text-5xl font-bold">Ready to write your first line of Python?</h2>
          <p className="mt-4 text-lg text-slate-300">Join thousands of developers who accelerated their careers with PyLearn. No credit card required.</p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/courses/beginner" className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-4 text-lg font-bold text-slate-950 hover:bg-emerald-400 transition-all hover:scale-[1.02]">
              <Play size={20} fill="currentColor" /> Start Learning Now
            </Link>
            <Link href="/assessment" className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-8 py-4 text-lg font-semibold text-white hover:bg-slate-800 transition-all">
              <Trophy size={20} /> Try a Challenge
            </Link>
          </div>
        </div>
      </section>      
    </div>
  );
}