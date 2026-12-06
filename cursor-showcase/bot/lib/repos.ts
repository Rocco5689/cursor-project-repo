export const REPOS: readonly string[] = ["rocco5689/cursor-project-repo"];

export function watches(fullName: string): boolean {
  return REPOS.some((repo) => repo.toLowerCase() === fullName.toLowerCase());
}
