import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse I could invent for missing the morning standup:
// a smart lock that locks its own owner out, turning a routine meeting
// into a negotiation with my own front door. Tightened so the payoff
// lands inside the same breath: "spent standup negotiating".
const entry =
  "Sorry I missed standup — my smart lock decided I was an intruder, so I spent standup negotiating with my own front door through the letterbox.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
