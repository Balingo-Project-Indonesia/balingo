export type LearnerProgress = {
  streakDays: number;
  coins: number;
  hearts: number;
  dailyXp: number;
  dailyXpGoal: number;
  // Completed levels per lesson slug; a missing slug means no level is done yet.
  completedLevels: Partial<Record<string, number>>;
  // Materi phases whose exercise is done, per lesson slug; a missing slug means only phase 1 is open.
  completedMateriPhases: Partial<Record<string, number>>;
};

// TODO(backend): sample values from the reference design until accounts and storage exist.
// The design shows 3 in the top bar but "1 Hari" in the streak card; one value is used for both.
export const SAMPLE_PROGRESS: LearnerProgress = {
  streakDays: 3,
  coins: 1200,
  hearts: 5,
  dailyXp: 0,
  dailyXpGoal: 50,
  completedLevels: {},
  completedMateriPhases: {},
};

export type LevelStatus = "selesai" | "terbuka" | "terkunci";

// Levels before the first unfinished one are done, that one is open, the rest stay locked.
export function getLevelStatuses(levelCount: number, completed: number): LevelStatus[] {
  return Array.from({ length: levelCount }, (_, index) => {
    if (index < completed) return "selesai";
    return index === completed ? "terbuka" : "terkunci";
  });
}
