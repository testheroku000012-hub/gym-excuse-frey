// The Funniest Gym Excuse — make.fun bounty entry.
// Writes one excuse for skipping the gym today to /output/entry.txt.
// Gate: UTF-8 text of 1 to 200 characters. This line is 156 characters (158 bytes):
// a haunted-treadmill twist with the payoff landing on the last words,
// built on the most recognizable gym truth there is — nobody wants to
// share a dark room with a machine that trains itself at 3 a.m.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm skipping the gym today — the treadmill there started running by itself at 3 a.m., and I'm not going back until someone explains who it was training for.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
