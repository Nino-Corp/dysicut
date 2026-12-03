import { callCron } from "../lib/call-cron.mts";

export default async () => callCron("/api/cron/reminders");

// Heure UTC, identique à vercel.json.
export const config = { schedule: "0 16 * * *" };
