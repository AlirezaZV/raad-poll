import nextEnv from "@next/env";
import { createRsvpClient, getOrCreateResultsToken } from "../lib/rsvp-database.mjs";

const siteUrl = URL.canParse(process.argv[2]) ? new URL(process.argv[2]) : null;

if (!siteUrl || !["http:", "https:"].includes(siteUrl.protocol) || siteUrl.username || siteUrl.password) {
  console.error("Usage: npm run results:link -- https://your-site.example");
  process.exit(1);
}

nextEnv.loadEnvConfig(process.cwd());

const client = createRsvpClient();

try {
  const url = new URL("/results", siteUrl);
  url.hash = await getOrCreateResultsToken(client);
  console.log(url.href);
} finally {
  await client.close();
}
