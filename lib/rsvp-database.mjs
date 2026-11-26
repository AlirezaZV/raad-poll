import { randomBytes, timingSafeEqual } from "node:crypto";
import { MongoClient } from "mongodb";

export function createRsvpClient() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
  return new MongoClient(uri, { serverSelectionTimeoutMS: 5_000 });
}

function getDatabase(client) {
  const database = process.env.MONGODB_DB || "raad_poll";
  return client.db(database);
}

export function getRsvpCollection(client) {
  return getDatabase(client).collection("rsvps");
}

export function listRsvps(client, direction = 1) {
  return getRsvpCollection(client)
    .find({}, { projection: { _id: 0, name: 1, answer: 1, updatedAt: 1 } })
    .sort({ updatedAt: direction, _id: direction })
    .toArray();
}

let client;

function getAppClient() {
  client ??= createRsvpClient();
  return client;
}

export async function saveRsvp({ id, name, answer }) {
  const collection = getRsvpCollection(getAppClient());

  await collection.updateOne(
    { _id: id },
    { $set: { name, answer }, $currentDate: { updatedAt: true } },
    { upsert: true },
  );
}

const resultsKey = { _id: "results-link" };
const tokenPattern = /^[0-9a-f]{64}$/;

export async function getOrCreateResultsToken(client) {
  const record = await getDatabase(client).collection("settings").findOneAndUpdate(
    resultsKey,
    { $setOnInsert: { token: randomBytes(32).toString("hex") } },
    { upsert: true, returnDocument: "after" },
  );
  return record.token;
}

export async function readResults(token) {
  if (!tokenPattern.test(token)) return null;

  const client = getAppClient();
  const record = await getDatabase(client).collection("settings").findOne(resultsKey);
  if (!record || !tokenPattern.test(record.token)) return null;

  if (!timingSafeEqual(Buffer.from(token, "hex"), Buffer.from(record.token, "hex"))) {
    return null;
  }

  return listRsvps(client, -1);
}
