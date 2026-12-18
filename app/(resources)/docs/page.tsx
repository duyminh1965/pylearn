"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft, Search, BookOpen, Code2, Trophy, LayoutDashboard,
  Settings, HelpCircle, Menu, X, Zap, Target, Flame, Award,
  Lightbulb, AlertTriangle, CheckCircle2,
} from "lucide-react";

type DocSection = {
  id: string;
  title: string;
  content: React.ReactNode;
};

type DocCategory = {
  id: string;
  title: string;
  icon: React.ReactNode;
  sections: DocSection[];
};

const CATEGORIES: DocCategory[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: <BookOpen size={16} />,
    sections: [
      {
        id: "introduction",
        title: "Introduction",
        content: (
          <>
            <p>
              Welcome to <strong>PyLearn</strong> — an interactive, project-driven platform for mastering Python. Whether you're writing your first <code>print("Hello, World!")</code> or optimizing C-extensions, PyLearn provides a structured path with in-browser coding, hidden test suites, and personalized feedback.
            </p>
            <h3>What you can do on PyLearn</h3>
            <ul>
              <li>Learn Python through <strong>37+ bite-sized lessons</strong> across three skill tracks.</li>
              <li>Write and run Python code <strong>directly in your browser</strong> — no installation required.</li>
              <li>Test your knowledge with <strong>interactive quizzes</strong> after every lesson.</li>
              <li>Tackle <strong>real-world coding challenges</strong> graded by hidden test cases.</li>
              <li>Track your progress, earn XP, unlock achievements, and build a learning streak.</li>
            </ul>
            <div className="callout tip">
              <Lightbulb size={16} />
              <div>
                <strong>Tip:</strong> If you're brand new to programming, start with the <Link href="/courses/beginner">Beginner Track</Link>. If you already know the basics, jump into <Link href="/courses/intermediate">Intermediate</Link> or <Link href="/courses/advanced">Advanced</Link>.
              </div>
            </div>
          </>
        ),
      },
      {
        id: "creating-account",
        title: "Creating Your Account",
        content: (
          <>
            <p>
              To save your progress, sync across devices, and earn achievements, you'll need a PyLearn account.
            </p>
            <h3>How to sign up</h3>
            <ol>
              <li>Click the <strong>"Start Free"</strong> button in the top-right corner of the homepage.</li>
              <li>Enter your email address and choose a strong password (minimum 8 characters).</li>
              <li>Verify your email by clicking the link we send you.</li>
              <li>Log in and you're ready to start learning!</li>
            </ol>
            <div className="callout info">
              <CheckCircle2 size={16} />
              <div>
                <strong>Guest mode:</strong> You can explore lessons without an account, but your progress will only be stored locally in your browser and won't sync across devices.
              </div>
            </div>
          </>
        ),
      },
      {
        id: "first-steps",
        title: "Your First Steps",
        content: (
          <>
            <p>Once logged in, here's what we recommend doing first:</p>
            <ol>
              <li><strong>Visit your Dashboard</strong> — This is your home base. You'll see your learning paths, streak, XP level, and weekly goal.</li>
              <li><strong>Start the Beginner Track</strong> — Click <em>"Resume Lesson"</em> on the dashboard or navigate to <Link href="/courses/beginner">/courses/beginner</Link>.</li>
              <li><strong>Complete Lesson 1</strong> — Read the content, review the example code, and take the short quiz.</li>
              <li><strong>Try the Playground</strong> — Switch to the <em>"Playground"</em> tab and write your first Python code in the Monaco editor.</li>
              <li><strong>Visit the Assessment Workshop</strong> — Solve your first coding challenge to earn XP and unlock the "First Steps" achievement.</li>
            </ol>
          </>
        ),
      },
      {
        id: "navigation",
        title: "Navigating the Platform",
        content: (
          <>
            <p>PyLearn is organized into a few key areas, accessible from the top navigation bar:</p>
            <table>
              <thead>
                <tr>
                  <th>Section</th>
                  <th>What it does</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Courses</strong></td>
                  <td>Beginner, Intermediate, and Advanced learning tracks</td>
                </tr>
                <tr>
                  <td><strong>Assessment</strong></td>
                  <td>Coding challenges and projects graded by hidden tests</td>
                </tr>
                <tr>
                  <td><strong>Playground</strong></td>
                  <td>A free-form Python sandbox for experimentation</td>
                </tr>
                <tr>
                  <td><strong>Dashboard</strong></td>
                  <td>Your progress, XP, streaks, achievements, and recommendations</td>
                </tr>
                <tr>
                  <td><strong>Settings</strong></td>
                  <td>Account management, learning preferences, and password changes</td>
                </tr>
              </tbody>
            </table>
          </>
        ),
      },
    ],
  },
  {
    id: "learning-tracks",
    title: "Learning Tracks",
    icon: <BookOpen size={16} />,
    sections: [
      {
        id: "track-overview",
        title: "Track Overview",
        content: (
          <>
            <p>PyLearn offers three structured learning paths, each designed for a different skill level:</p>
            <div className="track-grid">
              <div className="track-card emerald">
                <BookOpen size={20} />
                <h4>Beginner</h4>
                <p>13 lessons · ~2.5 hours</p>
                <ul>
                  <li>Variables, operators, and data types</li>
                  <li>Control flow and loops</li>
                  <li>Functions, lists, dictionaries</li>
                  <li>File I/O and error handling</li>
                  <li>Introduction to OOP</li>
                </ul>
              </div>
              <div className="track-card blue">
                <Code2 size={20} />
                <h4>Intermediate</h4>
                <p>12 lessons · ~2 hours</p>
                <ul>
                  <li>Advanced functions (*args, **kwargs)</li>
                  <li>Comprehensions and generators</li>
                  <li>Decorators and metaprogramming</li>
                  <li>Type hinting and dataclasses</li>
                  <li>JSON, APIs, and regex</li>
                </ul>
              </div>
              <div className="track-card violet">
                <Zap size={20} />
                <h4>Advanced</h4>
                <p>12 lessons · ~2.5 hours</p>
                <ul>
                  <li>Asyncio and concurrency</li>
                  <li>The GIL and multiprocessing</li>
                  <li>Metaclasses and descriptors</li>
                  <li>Protocols and generics</li>
                  <li>C-extensions and profiling</li>
                </ul>
              </div>
            </div>
          </>
        ),
      },
      {
        id: "how-lessons-work",
        title: "How Lessons Work",
        content: (
          <>
            <p>Each lesson follows a consistent structure designed for effective learning:</p>
            <ol>
              <li>
                <strong>Introduction:</strong> A brief overview of what you'll learn and why it matters.
              </li>
              <li>
                <strong>Concept explanation:</strong> Clear, concise prose with real-world examples.
              </li>
              <li>
                <strong>Code example:</strong> A runnable Python snippet with syntax highlighting. Click <em>"Show sample output"</em> to see what it produces.
              </li>
              <li>
                <strong>Key concept box:</strong> A highlighted summary of the most important takeaway.
              </li>
              <li>
                <strong>Quiz:</strong> A quick knowledge check to reinforce what you just learned.
              </li>
            </ol>
            <div className="callout tip">
              <Lightbulb size={16} />
              <div>
                <strong>Pro tip:</strong> After reading a lesson, switch to the <em>"Playground"</em> tab and experiment with the code. Modifying examples is one of the fastest ways to internalize new concepts.
              </div>
            </div>
          </>
        ),
      },
      {
        id: "quizzes",
        title: "Quizzes & Knowledge Checks",
        content: (
          <>
            <p>Every lesson ends with a short quiz (typically 1 multiple-choice question). Here's how they work:</p>
            <ul>
              <li>Click the <strong>"Take lesson quiz"</strong> button at the bottom of any lesson.</li>
              <li>Select your answer from the options provided.</li>
              <li>Click <strong>"Check answer"</strong> to see if you're correct.</li>
              <li>If correct, you'll see an explanation and a <strong>"Continue to next lesson"</strong> button.</li>
              <li>If incorrect, review the explanation and try again — there's no penalty for wrong answers.</li>
            </ul>
            <p>Completing a quiz marks the lesson as complete and syncs your progress to your account.</p>
          </>
        ),
      },
    ],
  },
  {
    id: "code-editor",
    title: "Code Editor",
    icon: <Code2 size={16} />,
    sections: [
      {
        id: "monaco-editor",
        title: "The Monaco Editor",
        content: (
          <>
            <p>
              PyLearn uses the <strong>Monaco Editor</strong> — the same code editor that powers Visual Studio Code. It provides a professional coding experience directly in your browser.
            </p>
            <h3>Features</h3>
            <ul>
              <li><strong>Syntax highlighting</strong> for Python (keywords, strings, numbers, comments).</li>
              <li><strong>Line numbers</strong> for easy reference.</li>
              <li><strong>Keyboard shortcuts</strong> (Ctrl/Cmd+Z for undo, Ctrl/Cmd+F for find, etc.).</li>
              <li><strong>Auto-indentation</strong> that respects Python's whitespace rules.</li>
              <li><strong>Resizable</strong> — drag the bottom edge to make the editor taller.</li>
            </ul>
          </>
        ),
      },
      {
        id: "running-code",
        title: "Running Python Code",
        content: (
          <>
            <p>
              When you click <strong>"Run code"</strong> in the Playground or <strong>"Submit for grading"</strong> in the Assessment Workshop, your code is sent to our isolated Python runner.
            </p>
            <h3>How it works</h3>
            <ol>
              <li>Your code is transmitted securely over HTTPS.</li>
              <li>It's executed in a <strong>sandboxed environment</strong> with strict resource limits (CPU time, memory, file system access).</li>
              <li>The runner captures <code>stdout</code>, <code>stderr</code>, and any exceptions.</li>
              <li>Results are returned to your browser within seconds.</li>
            </ol>
            <div className="callout warning">
              <AlertTriangle size={16} />
              <div>
                <strong>Resource limits:</strong> Code that runs for more than 10 seconds or uses excessive memory will be terminated. This is to ensure fair usage for all learners.
              </div>
            </div>
          </>
        ),
      },
      {
        id: "playground",
        title: "The Playground",
        content: (
          <>
            <p>
              The Playground is a free-form sandbox where you can experiment with Python code without any constraints. It's perfect for:
            </p>
            <ul>
              <li>Testing ideas from lessons</li>
              <li>Prototyping solutions before submitting to challenges</li>
              <li>Exploring Python's standard library</li>
              <li>Practicing syntax and debugging</li>
            </ul>
            <p>
              Your code in the Playground is <strong>not saved</strong> to your account — it's purely for experimentation. If you want to save code, use the Assessment Workshop's project submissions.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: "assessment",
    title: "Assessment Workshop",
    icon: <Trophy size={16} />,
    sections: [
      {
        id: "challenges-overview",
        title: "Coding Challenges",
        content: (
          <>
            <p>
              The Assessment Workshop contains <strong>coding challenges</strong> — real-world problems that test your ability to write correct, efficient Python code.
            </p>
            <h3>How challenges work</h3>
            <ol>
              <li><strong>Browse challenges</strong> by topic, difficulty, or search term.</li>
              <li><strong>Read the prompt</strong> carefully — it describes the problem and expected behavior.</li>
              <li><strong>Write your solution</strong> in the Monaco editor.</li>
              <li><strong>Submit for grading</strong> — your code is tested against hidden test cases.</li>
              <li><strong>View results</strong> — see your score, which tests passed, and any error messages.</li>
            </ol>
          </>
        ),
      },
      {
        id: "hidden-tests",
        title: "Hidden Test Cases",
        content: (
          <>
            <p>
              Each challenge has a set of <strong>hidden test cases</strong> that verify your solution works correctly. These tests are not visible to you — they run on our server after you submit.
            </p>
            <h3>Why hidden tests?</h3>
            <ul>
              <li>They ensure your solution handles <strong>edge cases</strong> (empty inputs, large numbers, special characters).</li>
              <li>They prevent "gaming the system" by hardcoding answers for visible tests.</li>
              <li>They simulate real-world software testing, where you must write robust code without knowing all inputs in advance.</li>
            </ul>
            <div className="callout info">
              <CheckCircle2 size={16} />
              <div>
                <strong>Scoring:</strong> Your score is calculated as <code>(passed tests / total tests) × 100</code>. A score of 100% means all hidden tests passed.
              </div>
            </div>
          </>
        ),
      },
      {
        id: "hints",
        title: "The Hint System",
        content: (
          <>
            <p>
              Stuck on a challenge? Each challenge includes a <strong>hint ladder</strong> — a series of progressively more specific hints to guide you toward the solution without giving it away.
            </p>
            <h3>How to use hints</h3>
            <ol>
              <li>Try solving the challenge on your own first.</li>
              <li>If you're stuck, click <strong>"Reveal next hint"</strong>.</li>
              <li>Hints start general (e.g., "Consider using a dictionary") and become more specific.</li>
              <li>There's <strong>no penalty</strong> for using hints — they're there to help you learn.</li>
            </ol>
          </>
        ),
      },
      {
        id: "projects",
        title: "Projects",
        content: (
          <>
            <p>
              In addition to individual challenges, the Assessment Workshop includes <strong>projects</strong> — larger, multi-step tasks that simulate real-world software development.
            </p>
            <h3>What makes a project different?</h3>
            <ul>
              <li><strong>Longer scope:</strong> Projects require more code and multiple functions/classes.</li>
              <li><strong>Requirements list:</strong> Each project has a checklist of features to implement.</li>
              <li><strong>Acceptance tests:</strong> Similar to hidden tests, but focused on overall functionality.</li>
              <li><strong>Portfolio-worthy:</strong> Completed projects can be showcased in your profile.</li>
            </ul>
          </>
        ),
      },
    ],
  },
  {
    id: "dashboard",
    title: "Dashboard & Gamification",
    icon: <LayoutDashboard size={16} />,
    sections: [
      {
        id: "dashboard-overview",
        title: "Dashboard Overview",
        content: (
          <>
            <p>
              Your <Link href="/dashboard">Dashboard</Link> is your personal learning hub. It displays:
            </p>
            <ul>
              <li><strong>Welcome message</strong> with your name and streak count.</li>
              <li><strong>Stats grid:</strong> Lessons completed, challenges solved, time spent, overall progress.</li>
              <li><strong>Continue learning card:</strong> Picks up where you left off in your current track.</li>
              <li><strong>Learning paths:</strong> Progress bars for Beginner, Intermediate, and Advanced tracks.</li>
              <li><strong>Recent attempts:</strong> Your latest challenge submissions and scores.</li>
              <li><strong>Weekly goal:</strong> Track your learning minutes against your target.</li>
              <li><strong>XP & level:</strong> Your experience points and progression to the next level.</li>
              <li><strong>Achievements:</strong> Badges you've unlocked (and ones still locked).</li>
            </ul>
          </>
        ),
      },
      {
        id: "xp-levels",
        title: "XP & Levels",
        content: (
          <>
            <p>
              As you learn, you earn <strong>XP (experience points)</strong>. Every 250 XP, you level up.
            </p>
            <h3>How to earn XP</h3>
            <table>
              <thead>
                <tr>
                  <th>Action</th>
                  <th>XP Earned</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Complete a lesson</td>
                  <td>50 XP</td>
                </tr>
                <tr>
                  <td>Solve a coding challenge</td>
                  <td>30 XP</td>
                </tr>
                <tr>
                  <td>Complete an exercise</td>
                  <td>10 XP</td>
                </tr>
                <tr>
                  <td>Pass a project</td>
                  <td>100 XP</td>
                </tr>
                <tr>
                  <td>Score 100% on a submission</td>
                  <td>+5 XP bonus</td>
                </tr>
              </tbody>
            </table>
          </>
        ),
      },
      {
        id: "streaks",
        title: "Learning Streaks",
        content: (
          <>
            <p>
              A <strong>streak</strong> is the number of consecutive days you've engaged with the platform. Streaks encourage consistent practice.
            </p>
            <h3>How streaks are calculated</h3>
            <ul>
              <li>Any learning activity counts: completing a lesson, solving a challenge, or submitting an exercise.</li>
              <li>Your streak increments at midnight UTC each day you're active.</li>
              <li>If you miss a day, your streak resets to 0 (but your <strong>longest streak</strong> is preserved).</li>
            </ul>
            <div className="callout tip">
              <Flame size={16} />
              <div>
                <strong>Tip:</strong> Even 5 minutes of practice counts! Read a lesson, take a quiz, or try one challenge to keep your streak alive.
              </div>
            </div>
          </>
        ),
      },
      {
        id: "achievements",
        title: "Achievements",
        content: (
          <>
            <p>
              Achievements are badges you unlock by reaching specific milestones. They appear on your Dashboard and serve as motivation.
            </p>
            <h3>Available achievements</h3>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Requirement</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><Award size={14} className="inline" /> First Steps</td>
                  <td>Complete your first lesson</td>
                </tr>
                <tr>
                  <td><Flame size={14} className="inline" /> Week Warrior</td>
                  <td>Reach a 7-day streak</td>
                </tr>
                <tr>
                  <td><Trophy size={14} className="inline" /> Bug Hunter</td>
                  <td>Pass 10 coding challenges</td>
                </tr>
                <tr>
                  <td><BookOpen size={14} className="inline" /> Pythonista</td>
                  <td>Finish the Beginner track</td>
                </tr>
                <tr>
                  <td><Zap size={14} className="inline" /> Architect</td>
                  <td>Finish the Advanced track</td>
                </tr>
                <tr>
                  <td><Target size={14} className="inline" /> Perfectionist</td>
                  <td>Score 100% on 5 submissions</td>
                </tr>
              </tbody>
            </table>
          </>
        ),
      },
    ],
  },
  {
    id: "account",
    title: "Account & Settings",
    icon: <Settings size={16} />,
    sections: [
      {
        id: "profile",
        title: "Profile Management",
        content: (
          <>
            <p>
              You can update your profile information from the <Link href="/settings">Settings</Link> page.
            </p>
            <h3>What you can change</h3>
            <ul>
              <li><strong>Display name:</strong> How your name appears on the platform.</li>
              <li><strong>Password:</strong> Update your password (requires your current password for verification).</li>
            </ul>
            <div className="callout info">
              <CheckCircle2 size={16} />
              <div>
                <strong>Note:</strong> Your email address cannot be changed for security reasons. If you need to update it, please contact support.
              </div>
            </div>
          </>
        ),
      },
      {
        id: "learning-preferences",
        title: "Learning Preferences",
        content: (
          <>
            <p>
              In Settings, you can customize your learning experience:
            </p>
            <ul>
              <li><strong>Weekly goal:</strong> Set a target number of minutes to learn per week (30–420 min).</li>
              <li><strong>Preferred pace:</strong> Choose Casual, Steady, or Intense — this affects recommendations.</li>
              <li><strong>Focus topics:</strong> Select areas you want to prioritize (e.g., Algorithms, Web Development, Data Science).</li>
            </ul>
            <p>
              These preferences influence the recommendations you see on your Dashboard and help tailor your learning journey.
            </p>
          </>
        ),
      },
      {
        id: "account-deletion",
        title: "Deleting Your Account",
        content: (
          <>
            <p>
              If you wish to delete your account, you can do so from the <Link href="/settings">Settings</Link> page.
            </p>
            <h3>What happens when you delete your account</h3>
            <ul>
              <li>All your personal data (name, email, password hash) is permanently removed.</li>
              <li>All learning progress (lesson completions, quiz scores) is deleted.</li>
              <li>All assessment attempts, exercise submissions, and project code are erased.</li>
              <li>Your learning profile and preferences are removed.</li>
              <li>You are logged out immediately.</li>
            </ul>
            <div className="callout warning">
              <AlertTriangle size={16} />
              <div>
                <strong>Irreversible:</strong> Account deletion is permanent and cannot be undone. Make sure you've exported any code you want to keep before deleting.
              </div>
            </div>
          </>
        ),
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    icon: <HelpCircle size={16} />,
    sections: [
      {
        id: "code-wont-run",
        title: "Code Won't Run",
        content: (
          <>
            <p>If your code isn't executing, try these steps:</p>
            <ol>
              <li><strong>Check for syntax errors:</strong> The console will show a traceback if your code has a syntax issue.</li>
              <li><strong>Verify resource limits:</strong> Code that runs longer than 10 seconds or uses excessive memory will be terminated.</li>
              <li><strong>Refresh the page:</strong> Sometimes the editor state gets stuck. A hard refresh (Ctrl/Cmd+Shift+R) can help.</li>
              <li><strong>Check your internet connection:</strong> The code runner requires a stable connection to communicate with our servers.</li>
              <li><strong>Try a different browser:</strong> If the issue persists, try Chrome, Firefox, or Safari.</li>
            </ol>
          </>
        ),
      },
      {
        id: "progress-not-saving",
        title: "Progress Not Saving",
        content: (
          <>
            <p>If your progress isn't syncing to your account:</p>
            <ul>
              <li><strong>Ensure you're logged in:</strong> Progress is only synced for authenticated users. Guest progress is stored locally.</li>
              <li><strong>Check your connection:</strong> A failed API call will prevent syncing. Look for error messages in the UI.</li>
              <li><strong>Clear browser cache:</strong> Corrupted local storage can cause issues. Clear site data and log in again.</li>
              <li><strong>Contact support:</strong> If the problem persists, email <a href="mailto:support@pylearn.dev">support@pylearn.dev</a>.</li>
            </ul>
          </>
        ),
      },
      {
        id: "login-issues",
        title: "Login Issues",
        content: (
          <>
            <p>Having trouble logging in?</p>
            <ul>
              <li><strong>Forgot password:</strong> Use the "Forgot password" link on the login page to reset it via email.</li>
              <li><strong>Account locked:</strong> After 5 failed login attempts, your account is temporarily locked for 15 minutes.</li>
              <li><strong>Session expired:</strong> Sessions last 7 days. If you've been inactive, log in again.</li>
              <li><strong>Browser cookies:</strong> Ensure cookies are enabled for pylearn.dev. Our authentication relies on secure, HTTP-only cookies.</li>
            </ul>
          </>
        ),
      },
      {
        id: "faq",
        title: "Frequently Asked Questions",
        content: (
          <>
            <h3>Is PyLearn free?</h3>
            <p>Yes! All lessons, challenges, and features are completely free. There are no hidden costs or premium tiers.</p>

            <h3>Can I use PyLearn offline?</h3>
            <p>Currently, PyLearn requires an internet connection to run code and sync progress. Offline support may be added in the future.</p>

            <h3>What Python version does PyLearn use?</h3>
            <p>We run Python 3.11 in our sandboxed environment. Most standard library modules are available, but some system-level operations (like network requests) are restricted for security.</p>

            <h3>Can I download my code?</h3>
            <p>Yes! In the Playground and Assessment Workshop, you can copy your code from the editor and save it locally. We also plan to add a "Download all submissions" feature in the future.</p>

            <h3>How do I report a bug?</h3>
            <p>Email <a href="mailto:bugs@pylearn.dev">bugs@pylearn.dev</a> with a description of the issue, steps to reproduce, and your browser/OS. We appreciate detailed reports!</p>
          </>
        ),
      },
    ],
  },
];

export default function DocumentationPage() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);
  const [activeSection, setActiveSection] = useState(CATEGORIES[0].sections[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Flatten all sections for search
  const allSections = useMemo(() => {
    return CATEGORIES.flatMap(cat =>
      cat.sections.map(section => ({
        ...section,
        categoryId: cat.id,
        categoryTitle: cat.title,
      }))
    );
  }, []);

  // Filter sections based on search
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return allSections;
    const q = searchQuery.toLowerCase();
    return allSections.filter(s =>
      s.title.toLowerCase().includes(q) ||
      s.categoryTitle.toLowerCase().includes(q)
    );
  }, [searchQuery, allSections]);

  // Get current section content
  const currentSection = allSections.find(s => s.id === activeSection);

  // Scroll to top when section changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeSection]);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-600 transition-colors">
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Documentation</h1>
          <p className="mt-2 text-sm text-slate-500">Everything you need to know about using PyLearn.</p>
        </div>

        {/* Search Bar */}
        <div className="mb-6 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search documentation..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 shadow-sm"
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          
          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm max-h-[calc(100vh-8rem)] overflow-y-auto">
              <nav className="space-y-6">
                {CATEGORIES.map(category => (
                  <div key={category.id}>
                    <div className="flex items-center gap-2 px-2 mb-2">
                      <span className="text-emerald-600">{category.icon}</span>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {category.title}
                      </h3>
                    </div>
                    <div className="space-y-0.5">
                      {category.sections.map(section => (
                        <button
                          key={section.id}
                          onClick={() => {
                            setActiveCategory(category.id);
                            setActiveSection(section.id);
                          }}
                          className={`w-full text-left rounded-lg px-3 py-2 text-sm transition-colors ${
                            activeSection === section.id
                              ? "bg-emerald-50 text-emerald-700 font-semibold"
                              : "text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {section.title}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </nav>
            </div>
          </aside>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden flex items-center justify-center gap-2 w-full rounded-xl border border-slate-200 bg-white p-3 font-semibold text-slate-700 shadow-sm"
          >
            <Menu size={18} />
            Browse Documentation
          </button>

          {/* Main Content */}
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8 min-w-0">
            {searchQuery.trim() ? (
              // Search Results
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  Search Results for "{searchQuery}"
                </h2>
                {filteredSections.length === 0 ? (
                  <p className="text-slate-500">No results found. Try a different search term.</p>
                ) : (
                  <div className="space-y-3">
                    {filteredSections.map(section => (
                      <button
                        key={section.id}
                        onClick={() => {
                          setActiveCategory(section.categoryId);
                          setActiveSection(section.id);
                          setSearchQuery("");
                        }}
                        className="w-full text-left rounded-xl border border-slate-200 p-4 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all"
                      >
                        <div className="text-xs font-semibold text-slate-500 mb-1">{section.categoryTitle}</div>
                        <div className="font-bold text-slate-900">{section.title}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : currentSection ? (
              // Section Content
              <div className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-emerald-600 prose-a:no-underline hover:prose-a:underline prose-li:marker:text-emerald-500 prose-code:text-emerald-700 prose-code:bg-emerald-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-semibold">
                {currentSection.content}
              </div>
            ) : (
              <p className="text-slate-500">Select a section from the sidebar.</p>
            )}
          </article>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-100 p-4">
              <h2 className="font-bold text-lg">Documentation</h2>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <nav className="space-y-6">
                {CATEGORIES.map(category => (
                  <div key={category.id}>
                    <div className="flex items-center gap-2 px-2 mb-2">
                      <span className="text-emerald-600">{category.icon}</span>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {category.title}
                      </h3>
                    </div>
                    <div className="space-y-0.5">
                      {category.sections.map(section => (
                        <button
                          key={section.id}
                          onClick={() => {
                            setActiveCategory(category.id);
                            setActiveSection(section.id);
                            setIsMobileMenuOpen(false);
                          }}
                          className={`w-full text-left rounded-lg px-3 py-2 text-sm transition-colors ${
                            activeSection === section.id
                              ? "bg-emerald-50 text-emerald-700 font-semibold"
                              : "text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {section.title}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}