import { MongoClient } from "mongodb";

export function createRsvpClient() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
  return new MongoClient(uri, { serverSelectionTimeoutMS: 5_000 });
}

export function getRsvpCollection(client) {
  const database = process.env.MONGODB_DB || "raad_poll";
  return client.db(database).collection("rsvps");
}

let client;

export async function saveRsvp({ id, name, answer }) {
  client ??= createRsvpClient();
  const collection = getRsvpCollection(client);

  await collection.updateOne(
    { _id: id },
    { $set: { name, answer }, $currentDate: { updatedAt: true } },
    { upsert: true },
  );
}
