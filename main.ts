import { mkdirSync, writeFileSync } from "node:fs";

const excuse = "I wasn't late; I was buffering in a more thoughtful dimension.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
