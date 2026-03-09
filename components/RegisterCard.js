import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";

function FormInput({ type, placeholder, value, onChange }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required
      className="h-12.5 w-full rounded-[10px] border border-white/70 bg-transparent px-4 text-[clamp(0.9rem,0.95vw,1rem)] text-white placeholder:text-white/65 focus:outline-none focus:ring-1 focus:ring-white/40 sm:h-13 lg:h-13.5 font-normal"
    />
  );
}

export default function RegisterCard() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Registration failed");
        return;
      }
      router.push("/");
    } catch {
      setError("Cannot connect to server. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="w-full max-w-112.5 rounded-[42px] border border-white/35 bg-linear-to-r from-white/12 via-slate-800/25 to-blue-900/20 p-6 shadow-[0_16px_50px_rgba(0,0,0,0.5)] backdrop-blur-[2px] sm:p-7 lg:p-8">
      <h3 className="text-center text-[clamp(2rem,2.5vw,3.1rem)] font-bold tracking-[0.2em]">
        REGISTER
      </h3>

      <form onSubmit={handleSubmit} className="mt-9 space-y-5 lg:mt-10">
        <FormInput
          type="email"
          placeholder="Email id"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <FormInput
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <FormInput
          type="password"
          placeholder="Re - enter Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        {error && (
          <p className="text-sm text-red-400 text-center">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-1 h-12.5 w-full rounded-[10px] bg-white text-[clamp(1.05rem,1.2vw,1.4rem)] font-bold text-black transition hover:bg-white/90 sm:h-13 lg:h-13.5 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Signing up..." : "SIGN UP"}
        </button>

        <div className="flex items-center gap-3 pt-2.5">
          <div className="h-px flex-1 bg-white/65" />
          <span className="text-[clamp(1rem,1.1vw,1.3rem)] text-white/90">or</span>
          <div className="h-px flex-1 bg-white/65" />
        </div>

        <div className="flex justify-center pt-1.5 text-[clamp(1.6rem,2vw,2.3rem)] font-semibold text-white/90">
          <span>G</span>
        </div>

        <p className="text-center text-sm text-white/60">
          Already have an account?{" "}
          <Link href="/" className="text-white/90 hover:text-white underline">
            Login
          </Link>
        </p>
      </form>
    </section>
  );
}
