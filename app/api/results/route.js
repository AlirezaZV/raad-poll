import { readResults } from "../../../lib/rsvp-database.mjs";
import { resultExports } from "../../../lib/results-format.mjs";

export const runtime = "nodejs";

const headers = { "Cache-Control": "private, no-store" };

export async function GET(request) {
  const authorization = request.headers.get("Authorization") || "";
  const token = authorization.match(/^Bearer (.+)$/i)?.[1] || "";
  const format = new URL(request.url).searchParams.get("format");

  try {
    const responses = await readResults(token);
    if (!responses) {
      return Response.json({ error: "Invalid results link" }, { status: 401, headers });
    }

    if (format === null) return Response.json({ responses }, { headers });
    if (format !== "xlsx" && format !== "pdf") {
      return Response.json({ error: "Unsupported format" }, { status: 400, headers });
    }

    const { filename, contentType } = resultExports[format];
    const file = format === "xlsx"
      ? await import("../../../lib/results-xlsx.mjs").then(({ createResultsXlsx }) => createResultsXlsx(responses))
      : await import("../../../lib/results-pdf.js").then(({ createResultsPdf }) => createResultsPdf(responses));

    return new Response(file, {
      headers: {
        ...headers,
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error("RSVP results could not be loaded", error.code || error.name);
    return Response.json({ error: "Results unavailable" }, { status: 503, headers });
  }
}
