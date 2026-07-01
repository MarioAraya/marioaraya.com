// Skills grouped as filesystem "folders" for the terminal `ls -la` UI.
// Grouping by proficiency conveys experience level (the "how good am I" ask):
// higher folders = stronger, ./learning = actively leveling up.

export interface SkillGroup {
  dir: string; // folder name shown after the permission bits
  perm: string; // fake unix perms — pure flavor
  size: string; // fake size — pure flavor
  label: string; // ./comment label in green
  tools: string[];
}

export const skills: SkillGroup[] = [
  {
    dir: "frontend",
    perm: "drwxr-x---",
    size: "42K",
    label: "./expert",
    tools: ["React", "Next.js", "TypeScript", "Tailwind", "Preact"],
  },
  {
    dir: "backend",
    perm: "drwxr-x---",
    size: "31K",
    label: "./daily-driver",
    tools: ["Node.js", "Go", "FastAPI", "PostgreSQL", "REST APIs"],
  },
  {
    dir: "devops",
    perm: "drwxr-x---",
    size: "24K",
    label: "./comfortable",
    tools: ["Docker", "nginx", "Traefik", "Gitea CI", "Linux"],
  },
  {
    dir: "learning",
    perm: "drwx------",
    size: "12K",
    label: "./leveling-up",
    tools: ["AWS", "Kubernetes", "Redis", "Python"],
  },
];
