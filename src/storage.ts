export function load(key: string, start: string[]): string[] {
  const saved = localStorage.getItem(key);
  if (saved === null) return start;

  return JSON.parse(saved);
}

export function save(key: string, list: string[]) {
  localStorage.setItem(key, JSON.stringify(list));
}
