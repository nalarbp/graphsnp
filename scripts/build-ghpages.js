// Builds the app for GitHub Pages (served under /graphsnp/) into docs/.
// build/ is left untouched (CRA 4.0.1 has no BUILD_PATH, so it is set aside and restored).
const { execSync } = require("child_process");
const fs = require("fs");

const BASE = "/graphsnp";
const rm = (p) => fs.rmSync(p, { recursive: true, force: true });

const hadBuild = fs.existsSync("build");
rm("build.bak");
if (hadBuild) fs.renameSync("build", "build.bak");

try {
  execSync("npm run build", {
    stdio: "inherit",
    env: { ...process.env, PUBLIC_URL: BASE, REACT_APP_BASENAME: BASE },
  });
  rm("docs");
  fs.renameSync("build", "docs");
  // GitHub Pages serves 404.html for unknown paths -> lets deep links reach the SPA
  fs.copyFileSync("docs/index.html", "docs/404.html");
} finally {
  rm("build");
  if (hadBuild) fs.renameSync("build.bak", "build");
}
console.log("docs/ is ready (base path " + BASE + ")");
