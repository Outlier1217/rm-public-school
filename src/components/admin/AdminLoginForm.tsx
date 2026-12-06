
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  LoaderCircle,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

export default function AdminLoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.message || "Unable to sign in.");
        return;
      }

      router.replace("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-decoration admin-decoration-one" />
      <div className="admin-login-decoration admin-decoration-two" />

      <div className="admin-login-container">
        <a href="/" className="admin-back-home">
          <ArrowRight size={15} className="back-home-icon" />
          Back to school website
        </a>

        <section className="admin-login-card">
          <div className="admin-login-brand">
            <Image
              src="/logo.png"
              alt="R M Public Sr. Sec. School"
              width={78}
              height={78}
              priority
            />

            <span className="admin-brand-label">R M PUBLIC</span>
            <h1>School Administration</h1>
            <p>Management Portal</p>
          </div>

          <div className="admin-login-divider">
            <span />
            <ShieldCheck size={19} />
            <span />
          </div>

          <div className="admin-login-heading">
            <h2>Welcome back</h2>
            <p>Sign in to access the school management panel.</p>
          </div>

          <form onSubmit={handleSubmit} className="admin-login-form">
            <label className="admin-login-field">
              <span>Email address</span>
              <div className="admin-input-wrap">
                <Mail size={18} />
                <input
                  type="email"
                  placeholder="Enter your admin email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="username"
                  maxLength={255}
                  required
                />
              </div>
            </label>

            <label className="admin-login-field">
              <span>Password</span>
              <div className="admin-input-wrap">
                <LockKeyhole size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  maxLength={72}
                  required
                />

                <button
                  type="button"
                  className="admin-password-toggle"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            {error && (
              <div className="admin-login-error" role="alert">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="admin-login-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle className="spin" size={19} />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in to dashboard
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="admin-login-security">
            <LockKeyhole size={14} />
            <span>Authorized school management access only</span>
          </div>
        </section>

        <p className="admin-login-footer">
         © 2026 R M Public Sr. Sec. School
        </p>
      </div>
    </main>
  );
}
