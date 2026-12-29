import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const sourceEntry = "src/app/page.tsx";

if (!existsSync(sourceEntry)) {
  const parts = Array.from({ length: 9 }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    return readFileSync(`source-parts/part-${number}.b64.txt`, "utf8").trim();
  });

  const tarPath = ".nextgen-source.tar";
  writeFileSync(tarPath, gunzipSync(Buffer.from(parts.join(""), "base64")));

  try {
    execFileSync("tar", ["-xf", tarPath], { stdio: "inherit" });
  } finally {
    rmSync(tarPath, { force: true });
  }
}

if (!existsSync(sourceEntry)) {
  throw new Error("The Next.js application source could not be reconstructed.");
}
