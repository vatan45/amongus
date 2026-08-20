import { Starfield, Crewmate, Card, VoteForm } from "@/components";
import type { CrewmateColor } from "@/components";

const TASK_LIST = [
  { label: "Date", value: "Aug 20" },
  { label: "Time", value: "9:30 AM Onwards" },
  { label: "Venue", value: "Seminar Hall (Block E)" },
];

const CREW_COLORS: CrewmateColor[] = [
  "red",
  "blue",
  "green",
  "yellow",
  "orange",
  "pink",
  "purple",
  "cyan",
  "white",
  "black",
];

export default function Home() {
  return (
    <>
      <Starfield />

      <main className="relative z-10 min-h-screen flex flex-col">
        {/* ──────────── Header / Branding Bar ──────────── */}
        <header className="w-full px-4 pt-5 pb-3 md:px-8 md:pt-6">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
            {/* CU Branding Placeholder */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-crew-red flex items-center justify-center font-display font-bold text-sm md:text-base text-white shadow-md">
                CU
              </div>
              <div className="hidden sm:block">
                <p className="font-display font-bold text-sm md:text-base leading-tight text-crew-white">
                  Chandigarh University
                </p>
                <p className="text-[10px] md:text-xs text-crew-white/50 uppercase tracking-widest">
                  Uttar Pradesh
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-10 bg-glass-border" />

            {/* IEDC Branding Placeholder */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-space-600 border border-glass-border flex items-center justify-center font-display font-bold text-sm md:text-base text-crew-white shadow-md">
                iEDC
              </div>
            </div>
          </div>
        </header>

        {/* ──────────── Hero Section ──────────── */}
        <section className="flex-1 flex flex-col items-center justify-center px-4 py-8 md:py-12">
          <div className="max-w-4xl mx-auto text-center">
            {/* Title */}
            <div className="mb-6 md:mb-8">
              <h1 className="font-display font-extrabold leading-none">
                <span className="block text-2xl sm:text-3xl md:text-4xl text-crew-white/80 mb-1 text-shadow-white tracking-wide">
                  Founder&apos;s
                </span>
                <span className="block text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-crew-white text-shadow-glow tracking-tight uppercase">
                  Among Us
                </span>
              </h1>
            </div>

            {/* Tagline */}
            <div className="mb-8 md:mb-10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6">
              <p className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-crew-white">
                11{" "}
                <span className="text-crew-cyan">Founders</span>
              </p>
              <p className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-crew-white">
                1{" "}
                <span className="text-crew-red">Impostor</span>
              </p>
            </div>

            {/* Crewmate Parade */}
            <div className="mb-10 md:mb-14 flex items-end justify-center gap-1 sm:gap-2 md:gap-3 flex-wrap">
              {CREW_COLORS.map((color, i) => (
                <div
                  key={color}
                  className="animate-float"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  <Crewmate
                    color={color}
                    size={48}
                    className="sm:w-[56px] sm:h-[56px] md:w-[68px] md:h-[68px] drop-shadow-lg"
                  />
                </div>
              ))}
            </div>

            {/* ──────────── Cards Grid ──────────── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 max-w-3xl mx-auto">
              {/* Admin Tasks Card */}
              <Card title="Admin Tasks">
                <ul className="space-y-3">
                  {TASK_LIST.map((task) => (
                    <li key={task.label} className="flex items-center gap-3">
                      <span className="flex-shrink-0 w-4 h-4 rounded border-2 border-crew-white/40 bg-transparent" />
                      <span className="font-body text-sm md:text-base text-crew-white/70">
                        <span className="uppercase tracking-wide font-semibold text-crew-white/90">
                          {task.label}:
                        </span>{" "}
                        {task.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Guest Speaker Task Card */}
              <Card
                title="Incoming Transmission"
                accent="linear-gradient(90deg, #6B2FBB 0%, #132ED1 100%)"
              >
                <div className="text-center py-2">
                  <p className="font-display text-xs md:text-sm uppercase tracking-widest text-crew-white/50 mb-2">
                    Crewmember [Guest Speaker]
                  </p>
                  <p className="font-display font-bold text-lg md:text-xl text-crew-white">
                    has{" "}
                    <span className="text-crew-red text-2xl md:text-3xl">1</span>
                  </p>
                  <p className="font-display font-bold text-base md:text-lg text-crew-white uppercase tracking-wider">
                    Seminar Incoming
                  </p>
                </div>
              </Card>
            </div>

            {/* ──────────── Vote Login Form ──────────── */}
            <div className="mt-12 md:mt-16 w-full max-w-md mx-auto">
              <VoteForm />
            </div>
          </div>
        </section>

        {/* ──────────── Bottom Bar — QR + Branding ──────────── */}
        <footer className="w-full px-4 py-6 md:px-8 md:py-8">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* QR Placeholder */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-xl bg-crew-white flex items-center justify-center p-2">
                {/* QR code placeholder — a grid pattern */}
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full"
                  aria-label="QR code placeholder"
                >
                  <rect width="100" height="100" fill="#D6E0F0" />
                  {/* Corner squares */}
                  <rect x="5" y="5" width="25" height="25" rx="3" fill="#0B0D17" />
                  <rect x="9" y="9" width="17" height="17" rx="2" fill="#D6E0F0" />
                  <rect x="13" y="13" width="9" height="9" rx="1" fill="#0B0D17" />

                  <rect x="70" y="5" width="25" height="25" rx="3" fill="#0B0D17" />
                  <rect x="74" y="9" width="17" height="17" rx="2" fill="#D6E0F0" />
                  <rect x="78" y="13" width="9" height="9" rx="1" fill="#0B0D17" />

                  <rect x="5" y="70" width="25" height="25" rx="3" fill="#0B0D17" />
                  <rect x="9" y="74" width="17" height="17" rx="2" fill="#D6E0F0" />
                  <rect x="13" y="78" width="9" height="9" rx="1" fill="#0B0D17" />

                  {/* Faux data pattern */}
                  <rect x="38" y="8" width="5" height="5" fill="#0B0D17" />
                  <rect x="48" y="8" width="5" height="5" fill="#0B0D17" />
                  <rect x="58" y="8" width="5" height="5" fill="#0B0D17" />
                  <rect x="38" y="18" width="5" height="5" fill="#0B0D17" />
                  <rect x="53" y="18" width="5" height="5" fill="#0B0D17" />
                  <rect x="38" y="38" width="5" height="5" fill="#0B0D17" />
                  <rect x="48" y="38" width="5" height="5" fill="#0B0D17" />
                  <rect x="58" y="38" width="5" height="5" fill="#0B0D17" />
                  <rect x="68" y="38" width="5" height="5" fill="#0B0D17" />
                  <rect x="78" y="38" width="5" height="5" fill="#0B0D17" />
                  <rect x="88" y="38" width="5" height="5" fill="#0B0D17" />
                  <rect x="38" y="48" width="5" height="5" fill="#0B0D17" />
                  <rect x="58" y="48" width="5" height="5" fill="#0B0D17" />
                  <rect x="78" y="48" width="5" height="5" fill="#0B0D17" />
                  <rect x="38" y="58" width="5" height="5" fill="#0B0D17" />
                  <rect x="48" y="58" width="5" height="5" fill="#0B0D17" />
                  <rect x="68" y="58" width="5" height="5" fill="#0B0D17" />
                  <rect x="88" y="58" width="5" height="5" fill="#0B0D17" />
                  <rect x="48" y="68" width="5" height="5" fill="#0B0D17" />
                  <rect x="58" y="68" width="5" height="5" fill="#0B0D17" />
                  <rect x="78" y="68" width="5" height="5" fill="#0B0D17" />
                  <rect x="48" y="78" width="5" height="5" fill="#0B0D17" />
                  <rect x="68" y="78" width="5" height="5" fill="#0B0D17" />
                  <rect x="88" y="78" width="5" height="5" fill="#0B0D17" />
                  <rect x="38" y="88" width="5" height="5" fill="#0B0D17" />
                  <rect x="58" y="88" width="5" height="5" fill="#0B0D17" />
                  <rect x="78" y="88" width="5" height="5" fill="#0B0D17" />
                  <rect x="88" y="88" width="5" height="5" fill="#0B0D17" />
                </svg>
              </div>
              <p className="font-display font-bold text-xs md:text-sm uppercase tracking-widest text-crew-white/60">
                Scan to Register
              </p>
            </div>

            {/* Footer text */}
            <div className="text-center sm:text-right">
              <p className="font-body text-xs md:text-sm text-crew-white/40">
                An IEDC Initiative × Chandigarh University
              </p>
              <p className="font-body text-[10px] md:text-xs text-crew-white/25 mt-1">
                #FoundersAmongUs
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
