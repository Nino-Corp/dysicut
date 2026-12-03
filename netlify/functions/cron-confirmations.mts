import { callCron } from "../lib/call-cron.mts";

export default async () => callCron("/api/cron/confirmations");

// Heure UTC, identique à vercel.json.
export const config = { schedule: "30 6 * * *" };
