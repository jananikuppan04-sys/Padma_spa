"use client";

import { LockKeyhole, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { hasSupabase } from "@/lib/booking-store";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const configured = hasSupabase();

  async function login(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    router.push("/admin");
  }

  function enterDemo() {
    window.localStorage.setItem("padma-demo-admin", "true");
    router.push("/admin");
  }

  return (
    <div className="admin-login card">
      <div className="icon-tile"><LockKeyhole /></div>
      <span className="eyebrow">Owner administration</span>
      <h2>Manage Padma Spa.</h2>
      <p className="lead">Monitor appointments, update availability and control blocked dates.</p>
      {configured ? (
        <form onSubmit={login} className="admin-login-form">
          <div className="form-field"><label htmlFor="admin-email">Admin email</label><input id="admin-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></div>
          <div className="form-field"><label htmlFor="admin-password">Password</label><input id="admin-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></div>
          {error && <div className="error-box">{error}</div>}
          <button className="button primary full" disabled={loading}>{loading ? "Signing in..." : "Secure sign in"}</button>
        </form>
      ) : (
        <div className="demo-login">
          <div className="info-box"><strong>Demo mode:</strong> Supabase is not configured yet. Use this local dashboard to test the complete workflow in this browser.</div>
          <button type="button" className="button primary full" onClick={enterDemo}>Enter demo dashboard</button>
        </div>
      )}
      <p className="security-note"><ShieldCheck size={16} /> Production access is protected by Supabase authentication and admin-only database policies.</p>
    </div>
  );
}
