import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import { Starfield } from "@/components";
import AdminLogoutButton from "./LogoutButton";
import AdminDashboardClient from "./AdminDashboardClient";

export default async function AdminDashboard() {
  const session = await verifySession();
  if (!session) redirect("/admin/login");

  return (
    <>
      <Starfield />

      <main className="relative z-10 min-h-screen px-4 py-8 md:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Top bar */}
          <header className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display font-bold text-2xl md:text-3xl text-crew-white">
                Mission Control
              </h1>
              <p className="font-body text-sm text-crew-white/50">
                Logged in as{" "}
                <span className="text-crew-cyan font-semibold">
                  {session.username}
                </span>
              </p>
            </div>
            <AdminLogoutButton />
          </header>

          <AdminDashboardClient />
        </div>
      </main>
    </>
  );
}
