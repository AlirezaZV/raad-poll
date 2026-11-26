import { readResults } from "../../../lib/rsvp-database.mjs";

export const runtime = "nodejs";

const headers = { "Cache-Control": "private, no-store" };

export async function GET(request) {
  const authorization = request.headers.get("Authorization") || "";
  const token = authorization.match(/^Bearer (.+)$/i)?.[1] || "";

  try {
    const responses = await readResults(token);
    if (!responses) {
      return Response.json({ error: "Invalid results link" }, { status: 401, headers });
    }

    return Response.json({ responses }, { headers });
  } catch (error) {
    console.error("RSVP results could not be loaded", error.code || error.name);
    return Response.json({ error: "Results unavailable" }, { status: 503, headers });
  }
}
