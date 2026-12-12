import Image from "next/image";
import Link from "next/link";

import type { LearnerProgress } from "@/app/belajar/learner-progress";
import { FOOTER_NAV } from "@/components/layout/footer-links";
import { Progress } from "@/components/ui/progress";

import { LearnerStats } from "./learner-stats";

const CARD_CLASS = "rounded-3xl bg-card px-7 pt-6 pb-7 shadow-[1px_2px_0_var(--card-edge)]";
const CARD_LABEL_CLASS = "font-semibold tracking-wide text-muted-foreground uppercase";

// Wide screens only: on narrower ones the stats move above the path and the cards are left out.
export function ProgressPanel({ progress }: { progress: LearnerProgress }) {
  const goalPercent = Math.min(100, Math.round((progress.dailyXp / progress.dailyXpGoal) * 100));
  const footerLinks = FOOTER_NAV.flatMap((group) => group.links);

  return (
    <aside
      aria-label="Progres belajar"
      className="sticky top-0 hidden h-svh w-97.5 shrink-0 flex-col self-start bg-sidebar px-10 pt-15 shadow-[-16px_0_32px_-12px_rgb(0_0_0/0.08)] xl:flex"
    >
      <LearnerStats progress={progress} />

      <section aria-labelledby="target-harian" className={`mt-21 ${CARD_CLASS}`}>
        <h2 id="target-harian" className={CARD_LABEL_CLASS}>
          Target harian
        </h2>
        <p className="mt-3.5 flex items-baseline gap-1.5">
          <span className="text-[2rem] leading-none font-bold text-brand">{progress.dailyXp}</span>
          <span className="text-lg font-semibold text-muted-foreground">/ {progress.dailyXpGoal} XP</span>
        </p>
        <Progress
          value={goalPercent}
          aria-label="Target harian"
          className="mt-6 h-4 *:data-[slot=progress-indicator]:bg-brand"
        />
      </section>

      <section aria-labelledby="streak" className={`mt-4 ${CARD_CLASS}`}>
        <h2 id="streak" className={CARD_LABEL_CLASS}>
          Streak
        </h2>
        <div className="mt-4 flex items-center gap-7">
          <span className="flex size-15 shrink-0 items-center justify-center rounded-2xl bg-streak-tile">
            <Image src="/assets/icons/runtutan-icon.webp" alt="" width={75} height={87} className="h-8.5 w-auto" />
          </span>
          <div>
            <p className="text-4xl leading-none font-semibold">{progress.streakDays} Hari</p>
            <p className="mt-2 text-sm text-muted-foreground">Terus semangat!</p>
          </div>
        </div>
      </section>

      <nav aria-label="Tautan Balingo" className="mt-10">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-sm underline-offset-4 hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
