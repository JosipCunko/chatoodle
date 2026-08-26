const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

// Avast HTTPS scanning intercepts oauth2.googleapis.com with its own
// certificate. Node does not trust that CA unless it is passed at startup.
const avastCa = "C:\\ProgramData\\Avast Software\\Avast\\wscert.pem";
if (!process.env.NODE_EXTRA_CA_CERTS && fs.existsSync(avastCa)) {
  process.env.NODE_EXTRA_CA_CERTS = avastCa;
}

const nextArgs = process.argv.slice(2);
const nextBin = path.join(
  __dirname,
  "..",
  "node_modules",
  "next",
  "dist",
  "bin",
  "next",
);

const child = spawn(process.execPath, [nextBin, ...nextArgs], {
  stdio: "inherit",
  env: process.env,
  cwd: path.join(__dirname, ".."),
});

child.on("exit", (code) => process.exit(code ?? 0));
