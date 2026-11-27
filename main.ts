// Monday, Reviewed in One Line — "Monday reviewed me first: late, answered
// everything 'per my last email', and asked for a raise by Friday."
// Writes the review line to /output/entry.txt.
// The line is 105 characters: a reversal of the review format — Monday
// reviews me instead of the other way round — with one concrete office
// detail ("per my last email") and the punchline ("a raise by Friday")
// landing last, so the joke turns before the reader gives up.
// Picked over two other drafts (a meeting about my calendar; an alarm
// that snoozed itself) because the reversal is the freshest angle in a
// field saturated with "one star" lists, inbox counts, and coffee.
// The line is written with no trailing newline, so the gate counts exactly
// 105 characters of UTF-8 text — one line, under the 200-character cap.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Monday reviewed me first: late, answered everything 'per my last email', and asked for a raise by Friday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
