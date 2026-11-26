import { saveRsvp } from "../../../lib/rsvp-database.mjs";

export const runtime = "nodejs";

export async function POST(request) {
  const payload = await request.json().catch(() => null);
  const { id, answer } = payload ?? {};
  const name = typeof payload?.name === "string" ? payload.name.trim() : "";

  if (typeof id !== "string" || !/^[a-f0-9]{32}$/.test(id)) {
    return Response.json({ error: "لطفاً صفحه را دوباره باز کنید." }, { status: 400 });
  }

  if (!name || name.length > 100 || /\p{Cc}/u.test(name)) {
    return Response.json(
      { error: "لطفاً نام و نام خانوادگی معتبری وارد کنید." },
      { status: 400 },
    );
  }

  if (answer !== "yes" && answer !== "no") {
    return Response.json({ error: "لطفاً یکی از گزینه‌ها را انتخاب کنید." }, { status: 400 });
  }

  try {
    await saveRsvp({ id, name, answer });
    return Response.json({ saved: true });
  } catch (error) {
    console.error("RSVP storage failed", error.code || error.name);
    return Response.json(
      { error: "ثبت پاسخ انجام نشد. لطفاً دوباره تلاش کنید." },
      { status: 503 },
    );
  }
}
