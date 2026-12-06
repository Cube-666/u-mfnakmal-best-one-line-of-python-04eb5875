// Best One Line of Python — make.fun entry.
// Writes a single line of Python to /output/entry.txt.
// The line turns the folder it runs in into a website a phone can open:
// a UDP "connect" (which sends nothing) reveals the machine's LAN address,
// the line prints that address as a URL, and the standard library's file
// handler serves the folder on port 8000. SimpleHTTPRequestHandler matters:
// http.server.test() with its default handler answers every GET with 501.
// flush=True matters too: without it the URL stays in the stdout buffer
// whenever output is redirected, and the user never sees where to point
// the phone (verified locally — the serving log appeared, the URL did not).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  'import http.server,socket;s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM);s.connect(("8.8.8.8",80));print(f"This folder is now a website: open http://{s.getsockname()[0]}:8000 on your phone",flush=True);http.server.test(http.server.SimpleHTTPRequestHandler,port=8000)';

// The gate: UTF-8 text of 1 to 500 characters, not only white space.
// The brief on top of it: exactly one line of Python.
function validate(line: string): void {
  if (line.length < 1 || line.length > 500) {
    throw new Error(`entry must be 1-500 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (!line.includes("SimpleHTTPRequestHandler")) {
    throw new Error("entry must serve files, not the default 501 handler");
  }
}

validate(LINE);

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
