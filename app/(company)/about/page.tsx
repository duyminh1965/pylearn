import Link from "next/link";
import { 
  Code2, Target, Users, Zap, BookOpen, Heart, 
  ArrowRight, CheckCircle2, Globe, Terminal, Sparkles
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-[#0f172a] pt-20 pb-24 md:pt-32 md:pb-40">
        {/* Background decorative blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-125 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-150 h-100 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-semibold text-emerald-300 mb-6">
            <Sparkles size={16} />
            <span>Our Mission</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white">
            Empowering the next generation of <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-cyan-400">Python developers</span>.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
            We believe the best way to learn to code is by writing code. PyLearn was built to bridge the gap between passive tutorials and real-world software engineering.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/courses/beginner" className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-base font-bold text-slate-950 hover:bg-emerald-400 transition-all hover:scale-[1.02]">
              Start Learning Free <ArrowRight size={18} />
            </Link>
            <Link href="#our-story" className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-6 py-3.5 text-base font-semibold text-white hover:bg-slate-800 transition-all">
              Read Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* ================= OUR STORY ================= */}
      <section id="our-story" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Born from "Tutorial Hell"</h2>
              <div className="mt-6 space-y-4 text-lg text-slate-600 leading-relaxed">
                <p>
                  We’ve all been there: watching hour after hour of video tutorials, feeling like we understand everything, only to stare at a blank screen when it’s time to build something on our own.
                </p>
                <p>
                  PyLearn was created to solve this exact problem. We wanted to build a platform that doesn't just <em>tell</em> you how Python works, but forces you to <em>prove</em> it through interactive, hands-on challenges.
                </p>
                <p>
                  From day one, our philosophy has been simple: <strong className="text-slate-900">Read a concept, write the code, get instant feedback, and level up.</strong> No setup, no environment configuration headaches—just pure, focused learning right in your browser.
                </p>
              </div>
              
              <div className="mt-8 flex flex-wrap gap-4">
                {["No setup required", "Instant feedback", "Real-world scenarios"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg">
                    <CheckCircle2 size={16} /> {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Stylized Code Graphic */}
            <div className="relative">
              <div className="absolute -inset-4 bg-linear-to-r from-emerald-500 to-violet-500 rounded-2xl opacity-20 blur-xl" />
              <div className="relative rounded-2xl border border-slate-200 bg-[#1e1e2e] shadow-2xl overflow-hidden">
                <div className="flex items-center gap-2 border-b border-slate-700/50 px-4 py-3 bg-[#181825]">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-rose-500" />
                    <div className="h-3 w-3 rounded-full bg-amber-500" />
                    <div className="h-3 w-3 rounded-full bg-emerald-500" />
                  </div>
                  <span className="ml-2 text-xs text-slate-400 font-mono">mission.py</span>
                </div>
                <div className="p-6 font-mono text-sm leading-6">
                  <div className="text-slate-400"># The PyLearn Philosophy</div>
                  <div><span className="text-purple-400">class</span> <span className="text-yellow-300">Learner</span>:</div>
                  <div className="pl-4"><span className="text-purple-400">def</span> <span className="text-yellow-300">__init__</span>(<span className="text-orange-300">self</span>):</div>
                  <div className="pl-8"><span className="text-orange-300">self</span>.curiosity = <span className="text-green-400">True</span></div>
                  <div className="pl-8"><span className="text-orange-300">self</span>.tools = [<span className="text-green-400">"Interactive"</span>, <span className="text-green-400">"Practical"</span>]</div>
                  <div className="mt-4"><span className="text-purple-400">def</span> <span className="text-yellow-300">grow</span>(<span className="text-orange-300">self</span>):</div>
                  <div className="pl-8"><span className="text-purple-400">return</span> <span className="text-green-400">"From beginner to architect"</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className="py-20 bg-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">What drives us</h2>
            <p className="mt-4 text-lg text-slate-600">Our platform is built on four foundational pillars that guide every feature we ship.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Terminal className="h-8 w-8 text-emerald-600" />,
                title: "Learn by Doing",
                desc: "We replace passive video watching with active coding. If you aren't typing, you aren't learning."
              },
              {
                icon: <Target className="h-8 w-8 text-blue-600" />,
                title: "Real-World Focus",
                desc: "Our challenges aren't abstract puzzles. They mimic actual industry scenarios and best practices."
              },
              {
                icon: <Users className="h-8 w-8 text-violet-600" />,
                title: "Community First",
                desc: "Coding is a team sport. We foster a supportive environment where learners help each other grow."
              },
              {
                icon: <Globe className="h-8 w-8 text-amber-600" />,
                title: "Accessible to All",
                desc: "Whether you're a high school student or a career-switcher, our adaptive paths meet you where you are."
              }
            ].map((value, i) => (
              <div key={i} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300">
                <div className="mb-5 rounded-xl bg-slate-50 p-3 w-fit group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= IMPACT / STATS ================= */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0f172a] p-8 md:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Making a measurable impact</h2>
              <p className="text-slate-400 max-w-2xl mx-auto mb-12">We're proud of the community we've built and the developers we've helped launch their careers.</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { value: "10,000+", label: "Active Learners", icon: <Users size={24} className="text-emerald-400 mx-auto mb-3" /> },
                  { value: "500+", label: "Interactive Exercises", icon: <Code2 size={24} className="text-blue-400 mx-auto mb-3" /> },
                  { value: "50,000+", label: "Challenges Solved", icon: <Zap size={24} className="text-amber-400 mx-auto mb-3" /> },
                  { value: "98%", label: "Satisfaction Rate", icon: <Heart size={24} className="text-rose-400 mx-auto mb-3" /> },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    {stat.icon}
                    <div className="text-3xl md:text-4xl font-extrabold text-white">{stat.value}</div>
                    <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TEAM ================= */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Meet the team</h2>
            <p className="mt-4 text-lg text-slate-600">A small, passionate group of educators and engineers dedicated to your success.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Alex Chen", role: "Founder & Lead Educator", bio: "Former software engineer turned educator. Believes anyone can learn to code with the right guidance." },
              { name: "Sarah Miller", role: "Head of Curriculum", bio: "Python enthusiast with a decade of experience designing technical training programs for top tech companies." },
              { name: "David Park", role: "Lead Platform Engineer", bio: "Obsessed with performance and developer experience. Built the in-browser execution engine." }
            ].map((member, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="mx-auto h-20 w-20 rounded-full bg-linear-to-br from-slate-200 to-slate-300 flex items-center justify-center text-2xl font-bold text-slate-600 mb-4">
                  {member.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                <p className="text-sm font-semibold text-emerald-600 mb-3">{member.role}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-20 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <BookOpen size={48} className="mx-auto text-emerald-600 mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Ready to start your journey?</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Join thousands of developers who accelerated their careers with PyLearn. No credit card required, no setup needed.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/courses/beginner" className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-8 py-4 text-lg font-bold text-white hover:bg-emerald-700 transition-all hover:scale-[1.02]">
              Start Learning Now
            </Link>
            <Link href="/assessment" className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-8 py-4 text-lg font-semibold text-slate-700 hover:bg-slate-50 transition-all">
              Try a Challenge
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}