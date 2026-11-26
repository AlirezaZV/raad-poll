import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import nextEnv from "@next/env";
import { createRsvpClient, getRsvpCollection } from "../lib/rsvp-database.mjs";

nextEnv.loadEnvConfig(process.cwd());

function csvCell(value) {
  const text = String(value);
  const safeText = /^[=+\-@＝＋－＠]/u.test(text) ? `'${text}` : text;
  return `"${safeText.replaceAll('"', '""')}"`;
}

const output = resolve(process.argv[2] || ".data/rsvps.csv");
const client = createRsvpClient();

try {
  const responses = await getRsvpCollection(client)
    .find({}, { projection: { name: 1, answer: 1, updatedAt: 1 } })
    .sort({ updatedAt: 1, _id: 1 })
    .toArray();
  const lines = responses.map(({ name, answer, updatedAt }) =>
    [name, answer, updatedAt.toISOString()].map(csvCell).join(","),
  );

  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, "\uFEFF" + ["name,answer,updated_at", ...lines, ""].join("\r\n"));
  console.log(`Exported ${responses.length} response(s) to ${output}`);
} finally {
  await client.close();
}
