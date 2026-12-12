import Image from "next/image";

import type { LearnerProgress } from "@/app/belajar/learner-progress";

type Stat = {
  label: string;
  value: number;
  icon: { src: string; width: number; height: number; className: string };
  valueClassName: string;
};

export function LearnerStats({
  progress,
  className = "",
}: {
  progress: LearnerProgress;
  className?: string;
}) {
  const stats: Stat[] = [
    {
      label: "Runtutan hari",
      value: progress.streakDays,
      icon: { src: "/assets/icons/runtutan-icon.webp", width: 75, height: 87, className: "h-6 w-auto" },
      valueClassName: "text-stat-streak",
    },
    {
      label: "Koin",
      value: progress.coins,
      icon: { src: "/assets/icons/coin-icon.webp", width: 81, height: 81, className: "size-6.5" },
      valueClassName: "text-stat-coin",
    },
    {
      label: "Hati",
      value: progress.hearts,
      icon: { src: "/assets/icons/hati-icon.webp", width: 93, height: 93, className: "size-8" },
      valueClassName: "text-stat-heart",
    },
  ];

  return (
    <ul aria-label="Statistik belajar" className={`flex items-center justify-between ${className}`}>
      {stats.map(({ label, value, icon, valueClassName }) => (
        <li key={label} className="flex items-center gap-3">
          <Image src={icon.src} alt="" width={icon.width} height={icon.height} className={icon.className} />
          <span className={`text-[1.375rem] font-bold ${valueClassName}`}>
            <span className="sr-only">{label}: </span>
            {value}
          </span>
        </li>
      ))}
    </ul>
  );
}
