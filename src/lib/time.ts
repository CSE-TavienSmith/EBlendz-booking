// All times are shown in the barber's time zone, no matter where the visitor is.
const TIME_ZONE = "America/New_York";

// Building a date formatter is slow, so make each one once and reuse it.
const dayKeyFormat = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE });
const dayFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  weekday: "short",
  month: "short",
  day: "numeric",
});
const timeFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  hour: "numeric",
  minute: "2-digit",
});

// "2026-10-04" (used to group slots by day)
export function dayKey(iso: string): string {
  return dayKeyFormat.format(new Date(iso));
}

// "Sat, Oct 4"
export function formatDay(iso: string): string {
  return dayFormat.format(new Date(iso));
}

// "10:00 AM"
export function formatTime(iso: string): string {
  return timeFormat.format(new Date(iso));
}
