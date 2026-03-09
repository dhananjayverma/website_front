import RegisterCard from "@/components/RegisterCard";
import RegisterWelcomePanel from "@/components/RegisterWelcomePanel";

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      <div className="pointer-events-none absolute -bottom-48 left-14 h-168 w-2xl rounded-full bg-blue-700/25 blur-[130px]" />
      <div className="pointer-events-none absolute -right-20 top-24 h-136 w-136 rounded-full bg-blue-700/25 blur-[120px]" />

      <main className="mx-auto flex min-h-[calc(100vh-200px)] max-w-400 flex-col items-center justify-center gap-12 px-6 pb-8 pt-8 sm:px-10 lg:flex-row lg:gap-20 lg:px-14">
        <RegisterWelcomePanel />
        <RegisterCard />
      </main>
    </div>
  );
}
