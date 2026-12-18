import Link from "next/link";
import { Github, Twitter, Youtube, DiscIcon as Discord, Mail, ArrowRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { name: "Beginner Track", href: "/courses/beginner" },
      { name: "Intermediate Track", href: "/courses/intermediate" },
      { name: "Advanced Track", href: "/courses/advanced" },
      { name: "Assessment Workshop", href: "/assessment" },
      { name: "Code Playground", href: "/playground" },
    ],
    Resources: [
      { name: "Documentation", href: "/docs" },
      { name: "Community Forum", href: "/community" },
      { name: "Blog & Tutorials", href: "/blog" },
      { name: "Cheat Sheets", href: "/cheatsheets" },
    ],
    Company: [
      { name: "About Us", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Contact", href: "/contact" },
      { name: "Partners", href: "/partners" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
    ],
  };

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Newsletter Section */}
      {/* <div className="border-b border-slate-800 bg-slate-950/50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="text-2xl font-bold text-white">Stay ahead of the curve</h3>
              <p className="mt-2 text-slate-400">
                Get weekly Python tips, new challenge announcements, and exclusive tutorials delivered to your inbox.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <button className="flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 font-bold text-white hover:bg-emerald-500 transition-colors">
                Subscribe <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div> */}

      {/* Main Footer Links */}
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5 lg:gap-12">
          
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-sm">
                Py
              </div>
              <span className="text-lg font-bold text-white">PyLearn</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              The interactive platform for mastering Python, from basic syntax to advanced system architecture.
            </p>
            
            {/* Social Icons */}
            <div className="mt-6 flex gap-4">
              {[
                { icon: <Github size={20} />, href: "https://github.com", label: "GitHub" },
                { icon: <Twitter size={20} />, href: "https://twitter.com", label: "Twitter" },
                { icon: <Discord size={20} />, href: "https://discord.com", label: "Discord" },
                { icon: <Youtube size={20} />, href: "https://youtube.com", label: "YouTube" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-slate-800 p-2 text-slate-400 hover:bg-emerald-600 hover:text-white transition-all"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">{category}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {currentYear} PyLearn. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2 text-xs text-slate-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                All systems operational
              </span>
              <Link href="/status" className="text-xs text-slate-500 hover:text-slate-300">
                Status Page
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}