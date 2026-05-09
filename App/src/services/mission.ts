export interface Task {
  id: string;
  name: string;
  streak: number;
  lastCheckin: string | null;
}

export interface Mission {
  id: string;
  title: string;
  objective: string;
  color: string;
  tasks: Task[];
  deadline?: string; // ISO date format (YYYY-MM-DD)
}

export const missions: Mission[] = [];

export function getProgress(mission: Mission): number {
  if (mission.tasks.length === 0) return 0;

  const today = new Date().toISOString().split("T")[0];
  const tasksCompletedToday = mission.tasks.filter(
    (task) => task.lastCheckin === today,
  ).length;

  return Math.round((tasksCompletedToday / mission.tasks.length) * 100);
}

export function isStreakActive(task: Task): boolean {
  if (!task.lastCheckin) return false;

  const lastDate = new Date(task.lastCheckin);
  const today = new Date();
  const diffTime = today.getTime() - lastDate.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays <= 1;
}

export function handleTaskCheckin(task: Task): void {
  const today = new Date().toISOString().split("T")[0];

  if (task.lastCheckin === today) {
    return;
  }

  if (isStreakActive(task)) {
    task.streak += 1;
  } else {
    task.streak = 1;
  }

  task.lastCheckin = today;
}

export function updateMission(
  missionId: string,
  updates: Partial<Mission>,
): void {
  const mission = missions.find((m) => m.id === missionId);
  if (mission) {
    Object.assign(mission, updates);
  }
}

export function deleteMission(missionId: string): void {
  const index = missions.findIndex((m) => m.id === missionId);
  if (index !== -1) {
    missions.splice(index, 1);
  }
}
