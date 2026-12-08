import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateSupabasePublicEnv } from "../packages/validation/dist/index.js";
import {
  createPublicSupabaseClient,
  verifySupabaseConnectivity
} from "../packages/api-client/dist/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const content = fs.readFileSync(filePath, "utf8");
  const result = {};
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const value = trimmed.slice(eqIndex + 1).trim();
    result[key] = value;
  }
  return result;
}

async function checkTarget({ name, envPath, urlVarName, keyVarName }) {
  const raw = parseEnvFile(envPath);
  const rawUrl = raw[urlVarName] ?? "";
  const rawKey = raw[keyVarName] ?? "";

  const urlConfigured = Boolean(rawUrl && rawUrl !== "YOUR_SUPABASE_PROJECT_URL");
  const publishableKeyConfigured = Boolean(rawKey && rawKey !== "YOUR_PUBLISHABLE_KEY");

  let env;
  try {
    env = validateSupabasePublicEnv(
      { url: rawUrl, publishableKey: rawKey },
      { urlVarName, keyVarName }
    );
  } catch (err) {
    return {
      target: name,
      urlConfigured,
      publishableKeyConfigured,
      envValid: false,
      reachable: false,
      authHealthy: false,
      apiKeyAccepted: false,
      authClientReady: false,
      error: err instanceof Error ? err.message : "Invalid environment"
    };
  }

  const client = createPublicSupabaseClient(env, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });

  const report = await verifySupabaseConnectivity(env, client);
  return {
    target: name,
    urlConfigured,
    publishableKeyConfigured,
    envValid: true,
    ...report
  };
}

async function main() {
  const targets = [
    {
      name: "web",
      envPath: path.join(rootDir, "apps", "web", ".env.local"),
      urlVarName: "NEXT_PUBLIC_SUPABASE_URL",
      keyVarName: "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"
    },
    {
      name: "mobile",
      envPath: path.join(rootDir, "apps", "mobile", ".env"),
      urlVarName: "EXPO_PUBLIC_SUPABASE_URL",
      keyVarName: "EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY"
    }
  ];

  const results = await Promise.all(targets.map(checkTarget));
  console.log(JSON.stringify({ results }, null, 2));

  const allPassed = results.every((r) => r.envValid && r.reachable && r.authClientReady);
  if (!allPassed) {
    process.exitCode = 1;
  }
}

main();
