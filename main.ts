import { readFileSync } from "node:fs";
const input = readFileSync(process.argv[2], "utf8");
let output = "";
for (const ch of input) {
  if (ch >= "a" && ch <= "z") output += ch.toUpperCase();
  else if (ch >= "A" && ch <= "Z") output += ch.toLowerCase();
  else output += ch;
}
const trimmed = output.replace(/[\r\n]+$/, "");
process.stdout.write(trimmed + "\n");
