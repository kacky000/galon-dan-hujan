import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Apakah semua air sama? Satu baris.
const LIMIT = 140;
const text = "Rumusnya sama, H₂O; yang beda cuma siapa yang jual: dari langit gratis, dari galon 20 ribu, di bandara 35 ribu.";

const n = [...text].length;
if (n < 1 || n > LIMIT || text.includes("\n")) throw new Error(`entry is ${n} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
