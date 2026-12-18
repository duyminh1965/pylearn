"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, Code2, BookOpen, Trophy, ChevronDown, User, Settings, LogOut, Sparkles, Layers, 
  Zap, GraduationCap, ArrowRight } from "lucide-react";
import { usePathname } from 'next/navigation';

export default function Header() {
  const [user, setUser] = useState<{id:string;email:string;name:string|null}|null>(null); 
  
  const pathname = usePathname();
    
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isMobileCoursesOpen, setIsMobileCoursesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const coursesDropdownRef = useRef<HTMLDivElement>(null);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
          fetch("/api/auth/me").then(r => r.json()).then(async data => {
            if (data.user) {
              setUser(data.user);              
            }
          }).catch(() => {});
        }, []);

  // Handle scroll effect for header background
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (coursesDropdownRef.current && !coursesDropdownRef.current.contains(event.target as Node)) {
        setIsCoursesOpen(false);
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close dropdowns on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCoursesOpen(false);
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const courseLevels = [
    {
      name: "Beginner",
      href: "/courses/beginner",
      icon: <BookOpen size={20} className="text-emerald-600" />,
      color: "emerald",
      description: "Start with the fundamentals of Python",
      lessons: "13 lessons · ~2.5 hours"
    },
    {
      name: "Intermediate",
      href: "/courses/intermediate",
      icon: <Layers size={20} className="text-blue-600" />,
      color: "blue",
      description: "Decorators, generators, and OOP patterns",
      lessons: "12 lessons · ~2 hours"
    },
    {
      name: "Advanced",
      href: "/courses/advanced",
      icon: <Zap size={20} className="text-violet-600" />,
      color: "violet",
      description: "Asyncio, metaclasses, and performance",
      lessons: "12 lessons · ~2.5 hours"
    }
  ];

  const otherNavLinks = [
    { name: "Assessment", href: "/assessment", icon: <Trophy size={16} /> },
    { name: "Playground", href: "/playground", icon: <Code2 size={16} /> },
  ];


  async function signOut() {
        await fetch("/api/auth/logout", { method: "POST" });
        setUser(null);         
    }

    const signedIn = () => {
        const returnTo = encodeURIComponent(window.location.pathname + window.location.search);
        window.location.href = `/signin?redirect=${returnTo}`;        
        //window.location.href = '/signin';
    }

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled 
          ? "bg-white/90 backdrop-blur-md border-slate-200 shadow-sm" 
          : "bg-white border-transparent"
      }`}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-lg shadow-sm group-hover:bg-emerald-700 transition-colors">
              Py
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">PyLearn</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {/* Courses with Dropdown */}
            <div ref={coursesDropdownRef} className="relative">
              <button
                onClick={() => setIsCoursesOpen(!isCoursesOpen)}
                onMouseEnter={() => setIsCoursesOpen(true)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors 
                  ${isCoursesOpen ? "bg-emerald-100 text-emerald-700" : "text-slate-600 hover:bg-emerald-100 hover:text-emerald-700"}
                  ${pathname.slice(0, "/courses".length) === "/courses" ? "bg-emerald-50 text-emerald-700":"text-slate-600"}
                  `}
                aria-expanded={isCoursesOpen}
                aria-haspopup="true"
              >
                <GraduationCap size={16} />
                Courses
                <ChevronDown size={14} 
                  className={`transition-transform duration-200 ${isCoursesOpen ? "rotate-180" : ""}`} 
                />
              </button>

              {/* Dropdown Panel */}
              {isCoursesOpen && (
                <div 
                  className="absolute left-1/2 -translate-x-1/2 mt-2 w-105 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl ring-1 ring-black ring-opacity-5"
                  onMouseLeave={() => setIsCoursesOpen(false)}
                >
                  <div className="px-3 py-2 mb-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Choose your path</p>
                  </div>
                  
                  {courseLevels.map((level) => (
                    <Link
                      key={level.name}
                      href={level.href}
                      onClick={() => setIsCoursesOpen(false)}
                      className={`group flex items-start gap-4 rounded-xl p-3 transition-all hover:bg-slate-50 ${
                        level.color === "emerald" ? "hover:border-l-emerald-500" :
                        level.color === "blue" ? "hover:border-l-blue-500" :
                        "hover:border-l-violet-500"
                      } border-l-4 border-l-transparent`}
                    >
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                        level.color === "emerald" ? "bg-emerald-100" :
                        level.color === "blue" ? "bg-blue-100" :
                        "bg-violet-100"
                      }`}>
                        {level.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 group-hover:text-slate-900">{level.name}</span>
                          <ArrowRight size={14} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-sm text-slate-600 mt-0.5">{level.description}</p>
                        <p className="text-xs text-slate-400 mt-1">{level.lessons}</p>
                      </div>
                    </Link>
                  ))}

                  {/* <div className="mt-2 border-t border-slate-100 pt-2 px-3 pb-2">
                    <Link 
                      href="/courses" 
                      className="flex items-center justify-between text-sm font-semibold text-emerald-700 hover:text-emerald-800 py-1"
                      onClick={() => setIsCoursesOpen(false)}
                    >
                      View all courses
                      <ArrowRight size={14} />
                    </Link>
                  </div> */}
                </div>
              )}
            </div>

            {/* Other Nav Links */}
            {otherNavLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium  hover:bg-emerald-100 hover:text-emerald-700 transition-colors
                  ${pathname === link.href ? "bg-emerald-50 text-emerald-700":" text-slate-600"}
                  `}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Auth / Actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div ref={profileDropdownRef} className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                  aria-expanded={isProfileOpen}
                  aria-haspopup="true"
                >
                  <div className="h-6 w-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">
                    {(user.name+"").charAt(0)}
                  </div>
                  <span>{(user.name+"").split(" ")[0]}</span> 
                  <ChevronDown size={14} className={`transition-transform ${isProfileOpen ? "rotate-180" : ""}`} />
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5">
                    <div className="px-4 py-3 border-b border-slate-100">
                      <p className="text-sm font-medium text-slate-900">{user.name}</p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                    <Link href="/dashboard" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <User size={14} /> Dashboard
                    </Link>
                    <Link href="/settings" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <Settings size={14} /> Settings
                    </Link>
                    <button 
                      onClick={() => { signOut(); setIsProfileOpen(false); }}
                      className="flex w-full items-center gap-2 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50"
                    >
                      <LogOut size={14} /> Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button 
                  onClick={() => { signedIn();}}
                  className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Log in
                </button>
                <Link 
                  href="/courses/beginner" 
                  className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-200"
                >
                  <Sparkles size={14} />
                  Start Free
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="space-y-1 px-4 py-4">
            
            {/* Mobile Courses Accordion */}
            <div>
              <button
                onClick={() => setIsMobileCoursesOpen(!isMobileCoursesOpen)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
                aria-expanded={isMobileCoursesOpen}
              >
                <div className="flex items-center gap-3">
                  <GraduationCap size={18} />
                  Courses
                </div>
                <ChevronDown 
                  size={16} 
                  className={`transition-transform ${isMobileCoursesOpen ? "rotate-180" : ""}`} 
                />
              </button>
              
              {isMobileCoursesOpen && (
                <div className="ml-4 mt-1 space-y-1 border-l-2 border-slate-100 pl-3">
                  {courseLevels.map((level) => (
                    <Link
                      key={level.name}
                      href={level.href}
                      onClick={() => { setIsMobileMenuOpen(false); setIsMobileCoursesOpen(false); }}
                      className="flex items-start gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50"
                    >
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
                        level.color === "emerald" ? "bg-emerald-100" :
                        level.color === "blue" ? "bg-blue-100" :
                        "bg-violet-100"
                      }`}>
                        {level.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-slate-900 text-sm">{level.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{level.description}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Other Mobile Links */}
            {otherNavLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
              >
                {link.icon}
                {link.name}
              </Link>
            ))}

            <div className="my-4 border-t border-slate-200" />
            
            {user ? (
              <>
                <div className="px-3 py-2">
                  <p className="text-sm font-medium text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
                <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="block rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50">
                  Dashboard
                </Link>
                <button 
                  onClick={() => { signOut(); setIsMobileMenuOpen(false); }}
                  className="block w-full text-left rounded-lg px-3 py-2 text-base font-medium text-rose-600 hover:bg-rose-50"
                >
                  Sign out
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-3 px-3 pt-2">
                <button 
                  onClick={() => { signedIn(); setIsMobileMenuOpen(false); }}
                  className="w-full rounded-lg border border-slate-200 py-2.5 text-center text-base font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Log in
                </button>
                <Link 
                  href="/courses/beginner"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full rounded-lg bg-emerald-600 py-2.5 text-center text-base font-bold text-white hover:bg-emerald-700"
                >
                  Start Learning Free
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}