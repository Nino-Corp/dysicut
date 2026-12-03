/**
 * Appelle une route cron du site avec le secret partagé (équivalent des crons de vercel.json).
 * Sans CRON_SECRET, rien n'est lancé : utile tant que Vercel exécute encore les tâches.
 */
export async function callCron(path: string): Promise<void> {
  const base = process.env.URL;
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.log(`[cron] ${path} ignoré : CRON_SECRET absent`);
    return;
  }
  if (!base) throw new Error("URL du site absente");

  // Une fonction planifiée Netlify est coupée à 30 s.
  const res = await fetch(new URL(path, base), {
    headers: { Authorization: `Bearer ${secret}` },
    signal: AbortSignal.timeout(28_000),
  });
  const body = await res.text();
  if (!res.ok) throw new Error(`[cron] ${path} : ${res.status} ${body.slice(0, 200)}`);
  console.log(`[cron] ${path} : ${body.slice(0, 200)}`);
}
