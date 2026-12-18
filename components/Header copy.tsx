"use client";
import React, { useEffect, useState } from 'react';
import { BookOpen, Clock3, Code2, Trophy } from 'lucide-react';

const Headers = () => {        
    const [user, setUser] = useState<{id:string;email:string;name:string|null}|null>(null);    
    const [done, setDone] = useState<number[]>([]);
    const [syncMessage, setSyncMessage] = useState("");   
    

    useEffect(() => {
        fetch("/api/auth/me").then(r => r.json()).then(async data => {
          if (data.user) {
            setUser(data.user);
            const response = await fetch("/api/progress");
            if (response.ok) {
              const saved = await response.json();
              setDone((saved.completed as string[]).map(slug => Number(slug.replace("lesson-", "")) - 1).filter(n => n >= 0 && n < 8));
              setSyncMessage("Progress synced to your account.");
            }
          }
        }).catch(() => {});
      }, []);

    async function signOut() {
        await fetch("/api/auth/logout", { method: "POST" });
        setUser(null); 
        setDone([]); 
        setSyncMessage("Signed out. Your saved progress remains in your account.");
    }

    const signedIn = () => {
        const returnTo = encodeURIComponent(window.location.pathname + window.location.search);
        window.location.href = `/signin?redirect=${returnTo}`;        
        //window.location.href = '/signin';
    }
        
  return (<>
    <section>
      <header className="bg-[#101a2d] text-white">
        <div className="mx-auto max-w-6xl px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-300 p-3 text-slate-900"><Code2 size={25} /></div>
            <div>
                <div className="text-xl font-bold">Python Academy</div>
                <div className="text-xs tracking-[.2em] text-slate-400">LEARN · CODE · CREATE</div>
            </div>
            <div className="ml-auto flex items-center gap-2">
                {user ? 
                    <>
                        <span className="hidden text-sm text-emerald-100 sm:inline">{user.name || user.email}</span>
                        <button onClick={signOut} className="rounded-full border border-white/20 px-3 py-2 text-sm">Sign out</button>
                    </> : 
                    <button 
                        onClick={() => { signedIn();}
                            /* setAuthOpen(!authOpen); 
                            setAuthMessage(""); } */
                        } 
                        className="rounded-full bg-emerald-300 px-4 py-2 text-sm font-bold text-slate-900"
                    >
                        Sign in / Create account
                    </button>}
            </div>
          </div>          
        </div>
      </header>      
    </section>
    </>
  )
}

export default Headers


