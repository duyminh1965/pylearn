"use client";
import React, { useEffect, useState } from 'react';

const Page = () => {
    
    const [authOpen, setAuthOpen] = useState(false);
    const [authMessage, setAuthMessage] = useState("");    
    const [authMode, setAuthMode] = useState<"login"|"register">("register");
    const [authName, setAuthName] = useState("");

    const [authEmail, setAuthEmail] = useState("");
    const [authPassword, setAuthPassword] = useState("");
    const [authBusy, setAuthBusy] = useState(false);
    
    async function submitAuth(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); 
    setAuthBusy(true); 
    setAuthMessage("");

    try {
      const response = await fetch(`/api/auth/${authMode}`, { 
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify({ email: authEmail, password: authPassword, name: authName }) 
      });

      const data = await response.json();
      if (!response.ok) { 
        setAuthMessage(data.error ?? "Unable to authenticate."); 
        return; 
      }

      setAuthOpen(false); 
      setAuthPassword(""); 
      setAuthMessage("");

      // Lấy URL cần quay về
        const params = new URLSearchParams(window.location.search);
        const redirect = params.get('redirect');

        // ⚠️ Bảo mật: chỉ cho phép đường dẫn nội bộ
        const safeRedirect = redirect && redirect.startsWith('/') && !redirect.startsWith('//')
            ? redirect : '/';

            window.location.href = safeRedirect;
    } 
    catch { 
      setAuthMessage("Could not reach the server. Check the database and try again."); 
    }
    finally { 
      setAuthBusy(false); 
    }
  }
    
  return (<>
    
        <section className="mx-auto mt-6 max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">{authMode === "register" ? "Create your account" : "Welcome back"}</h2>
              <p className="mt-1 text-sm text-slate-500">Save lesson completion and continue on another device.</p>
            </div>
            <button onClick={() => setAuthOpen(false)} className="text-sm text-slate-500">Close</button>
          </div>
          <form onSubmit={submitAuth} className="space-y-3">
            {authMode === "register" && 
              <input 
                value={authName} 
                onChange={e=>setAuthName(e.target.value)} 
                placeholder="Name (optional)" 
                maxLength={80} 
                className="w-full rounded-xl border border-slate-200 px-4 py-3"
              />
            }
                <input 
                    type="email" 
                    required value={authEmail} 
                    onChange={e=>setAuthEmail(e.target.value)} 
                    placeholder="Email address" 
                    autoComplete="email" 
                    className="w-full rounded-xl border border-slate-200 px-4 py-3"
                />
                <input 
                    type="password" 
                    required minLength={10} maxLength={128} 
                    value={authPassword} 
                    onChange={e=>setAuthPassword(e.target.value)} 
                    placeholder="Password (at least 10 characters)" 
                    autoComplete={authMode === "register" ? "new-password" : "current-password"} 
                    className="w-full rounded-xl border border-slate-200 px-4 py-3"
                />
                <button 
                    disabled={authBusy} 
                    className="w-full rounded-xl bg-slate-900 px-4 py-3 font-bold text-white disabled:opacity-50"
                >
                    {authBusy ? "Please wait…" : authMode === "register" ? "Create account" : "Sign in"}
                </button>
          </form>
            {authMessage && <p role="alert" className="mt-3 text-sm text-rose-600">{authMessage}</p>}
            <button 
                onClick={()=>{setAuthMode(
                    authMode === "register" ? "login" : "register");
                    setAuthMessage("");}
                    } 
                className="mt-4 text-sm font-semibold text-emerald-700"
            >
                {authMode === "register" ? "Already have an account? Sign in" : "New here? Create an account"}
            </button>
        </section>
    </>
  )
}

export default Page