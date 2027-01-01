import { execFileSync } from "node:child_process";
import * as prettier from "prettier";

const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });

const stagedFiles = git(
  "diff",
  "--cached",
  "--name-only",
  "--diff-filter=ACMR",
  "-z",
)
  .split("\0")
  .filter(Boolean);

const unformatted = [];

for (const file of stagedFiles) {
  const { ignored, inferredParser } = await prettier.getFileInfo(file, {
    ignorePath: [".gitignore", ".prettierignore"],
  });
  if (ignored || !inferredParser) continue;

  // prettier --check は作業ツリーを見るため使わない。整形後の git add を忘れても通ってしまう
  const source = git("show", `:${file}`);
  const options = await prettier.resolveConfig(file, { editorconfig: true });

  try {
    const ok = await prettier.check(source, { ...options, filepath: file });
    if (!ok) unformatted.push(file);
  } catch (error) {
    console.error(`${file}: ${error.message}`);
    unformatted.push(file);
  }
}

if (unformatted.length > 0) {
  console.error(
    [
      "Prettier の整形が崩れているため、コミットを止めました。",
      ...unformatted.map((file) => `  ${file}`),
      "pnpm run format で整形し、git add してからコミットしてください。",
    ].join("\n"),
  );
  process.exit(1);
}
