import { FormEvent, useEffect, useState } from "react";
import { LockKeyhole } from "lucide-react";
import AdminPanel from "./AdminPanel";

const apiUrl = ((import.meta as ImportMeta & { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL ?? "http://127.0.0.1:4000").replace(/\/$/, "");

export default function AdminGate() {
  const [status, setStatus] = useState<"checking" | "signed-out" | "signed-in">("checking");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${apiUrl}/admin-auth/session`, { credentials: "include" })
      .then((response) => setStatus(response.ok ? "signed-in" : "signed-out"))
      .catch(() => { setError("Admin service is unavailable. Start the backend to sign in."); setStatus("signed-out"); });
  }, []);

  const signIn = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch(`${apiUrl}/admin-auth/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) throw new Error();
      setPassword("");
      setStatus("signed-in");
    } catch {
      setError("The password is incorrect, or the admin service is unavailable.");
    }
  };

  if (status === "signed-in") return <AdminPanel />;

  return <main className="admin-login-page"><a href="/" className="admin-back">← Back to storefront</a><section className="admin-login-card">
    <LockKeyhole size={28} /><p className="eyebrow">Restricted area</p><h1>Admin sign in</h1><p>Enter the password configured securely on the server.</p>
    {status === "checking" ? <p>Checking your secure session…</p> : <form onSubmit={signIn}><label>Password<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>{error && <p className="admin-login-error">{error}</p>}<button className="admin-submit" type="submit">Sign in</button></form>}
  </section></main>;
}
