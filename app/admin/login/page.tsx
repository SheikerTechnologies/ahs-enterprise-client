import Image from "next/image";
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth";
import { LoginForm } from "@/components/admin/LoginForm";
import { LOGO_HEIGHT, LOGO_SRC, LOGO_WIDTH } from "@/lib/brand";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await getCurrentAdmin()) redirect("/admin");
  return (
    <main className="relative flex min-h-screen items-center justify-center bg-ink px-6 py-16">
      <div className="absolute inset-0 blueprint-grid" />
      <div className="relative w-full max-w-sm">
        <span className="mb-8 inline-flex rounded-sm bg-white p-4">
          <Image
            src={LOGO_SRC}
            alt="AHS Enterprise"
            width={LOGO_WIDTH}
            height={LOGO_HEIGHT}
            priority
            sizes="64px"
            className="h-10 w-auto object-contain"
          />
        </span>
        <p className="eyebrow flex items-center gap-3 text-amber">
          <span className="h-px w-8 bg-amber" />
          AHS Enterprise
        </p>
        <h1 className="font-display mt-4 mb-8 text-4xl font-extrabold uppercase tracking-tight text-white">
          Admin Sign In
        </h1>
        <LoginForm />
      </div>
    </main>
  );
}
