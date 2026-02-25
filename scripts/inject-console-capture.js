const fs = require("fs");
const path = require("path");

const buildDir = path.join(__dirname, "..", ".next");
const staticDir = path.join(buildDir, "static");
const scriptTag = '<script src="/dashboard-console-capture.js"></script>';

function injectIntoFile(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  if (content.includes(scriptTag)) return;
  const updated = content.replace("</head>", `${scriptTag}</head>`);
  fs.writeFileSync(filePath, updated, "utf8");
}

function walkDir(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  entries.forEach((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(fullPath);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      injectIntoFile(fullPath);
    }
  });
}

walkDir(staticDir);