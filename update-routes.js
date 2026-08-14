const fs = require("fs");
const path = require("path");

const files = [
  "src/routes/api/admin/homepage.ts",
  "src/routes/api/admin/leads/$id.ts",
  "src/routes/api/admin/leads/index.ts",
  "src/routes/api/admin/media.ts",
  "src/routes/api/admin/pages/$id/index.ts",
  "src/routes/api/admin/pages/$id/publish.ts",
  "src/routes/api/admin/pages/$id/restore.ts",
  "src/routes/api/admin/pages/index.ts",
  "src/routes/api/admin/resend-key.ts",
  "src/routes/api/admin/resend-sender.ts",
  "src/routes/api/admin/revalidate.ts",
  "src/routes/api/admin/settings.ts",
  "src/routes/api/leads.ts",
];

for (const file of files) {
  const filePath = path.join(__dirname, file);
  let content = fs.readFileSync(filePath, "utf8");

  // Replace import
  content = content.replace(
    /import\s+\{\s*createAPIFileRoute\s*\}\s+from\s+["']@tanstack\/react-start\/api["'];/g,
    'import { createFileRoute } from "@tanstack/react-router";',
  );

  // Replace export const Route
  // Match: export const Route = createAPIFileRoute("...path...")({
  // Capture: the path
  content = content.replace(
    /export\s+const\s+Route\s*=\s*createAPIFileRoute\((["'][^"']+["'])\)\(\{/g,
    "export const Route = createFileRoute($1)({\n  server: {\n    handlers: {",
  );

  // Replace trailing `});` at the end of the file with `    }\n  }\n});`
  // We can just find the last `});` by using lastIndexOf
  const lastIndex = content.lastIndexOf("});");
  if (lastIndex !== -1) {
    content =
      content.substring(0, lastIndex) + "    }\n  }\n});" + content.substring(lastIndex + 3);
  }

  // Also fix the server-env import error
  // Module '"@/lib/server-env"' has no exported member 'env'.
  // We replace import { env } from "@/lib/server-env"; with nothing if not used,
  // or change getEnv("RESEND_API_KEY") to process.env.RESEND_API_KEY
  content = content.replace(/import\s+\{\s*env\s*\}\s+from\s+["']@\/lib\/server-env["'];?\n?/g, "");

  fs.writeFileSync(filePath, content, "utf8");
  console.log(`Updated ${file}`);
}
