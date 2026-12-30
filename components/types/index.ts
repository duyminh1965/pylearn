
export const COURSE_CONFIG = {
  beginner: {
    title: "Learn Python: Beginner",
    tagline: "Your coding journey starts here",
    description: "Master the fundamentals with bite-sized lessons, interactive quizzes, and hands-on projects.",
    levelLabel: "Beginner friendly",
    apiRoute: "/api/progress/beginner",
    defaultCode: 'name = "Python learner"\nprint("Welcome, " + name)\n\nfor i in range(1, 4):\n    print("Practice", i)',
    textColor: 'text-emerald-500',
    bgColor: 'bg-emerald-50',
    _Color: 'emerald'
  },
  intermediate: {
    title: "Learn Python: Intermediate",
    tagline: "Bridge the gap between basics and mastery",
    description: "Level up with decorators, generators, type hinting, OOP patterns, and real-world data handling.",
    levelLabel: "Intermediate level",
    apiRoute: "/api/progress/intermediate",
    defaultCode: 'def greet(name: str) -> str:\n    return f"Hello, {name}!"\n\nprint(greet("Pythonista"))',
    textColor: 'text-blue-500',
    bgColor: 'bg-blue-100',
    _Color: 'blue'
  },
  advanced: {
    title: "Learn Python: Advanced",
    tagline: "Master Python's internals & performance",
    description: "Deep dive into asyncio, metaclasses, C-extensions, performance profiling, and advanced design patterns.",
    levelLabel: "Advanced level",
    apiRoute: "/api/progress/advanced",
    defaultCode: 'import asyncio\n\nasync def main():\n    print("Welcome to Advanced Python!")\n    await asyncio.sleep(1)\n    print("Mastering concurrency...")\n\nasyncio.run(main())',
    textColor: 'text-violet-500',
    bgColor: 'bg-violet-100',
    _Color: 'violet'
  }
  ,
  dsa: {
    title: "Learn Python: Data Structures & Algorithms",
    tagline: "Master Python's internals & performance",
    description: "Master the foundational building blocks of efficient software. Learn to analyze complexity, implement core data structures from scratch, and solve classic algorithmic problems.",
    levelLabel: "Dsa level",
    apiRoute: "/api/progress/dsa",
    defaultCode: 'import asyncio\n\nasync def main():\n    print("Welcome to Advanced Python!")\n    await asyncio.sleep(1)\n    print("Mastering concurrency...")\n\nasyncio.run(main())',
    textColor: 'text-blue-500',
    bgColor: 'bg-blue-100',
    _Color: 'blue',
    hours_: "3.5",
    lessons: DsaLessons
  },
} as const;
