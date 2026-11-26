"use client";

import { useEffect, useState } from "react";

const numbers = new Intl.NumberFormat("fa-IR");
const dates = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Tehran",
});

export default function ResultsView() {
  const [refresh, setRefresh] = useState(0);
  const [state, setState] = useState({ status: "loading" });

  useEffect(() => {
    let request;

    async function loadResults() {
      request?.abort();
      request = new AbortController();
      const { signal } = request;
      const token = window.location.hash.slice(1);

      if (!/^[0-9a-f]{64}$/.test(token)) {
        setState({ status: "denied" });
        return;
      }

      setState({ status: "loading" });

      try {
        const response = await fetch("/api/results", {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
          signal,
        });

        if (response.status === 401) {
          if (!signal.aborted) setState({ status: "denied" });
          return;
        }
        if (!response.ok) throw new Error("Results unavailable");

        const { responses } = await response.json();
        if (!signal.aborted) setState({ status: "ready", responses });
      } catch {
        if (!signal.aborted) setState({ status: "error" });
      }
    }

    loadResults();
    window.addEventListener("hashchange", loadResults);
    return () => {
      request?.abort();
      window.removeEventListener("hashchange", loadResults);
    };
  }, [refresh]);

  const { status, responses } = state;
  const yesCount = responses?.filter(({ answer }) => answer === "yes").length;

  return (
    <section className="results-panel" aria-busy={status === "loading"}>
      {status !== "denied" && (
        <button
          className="results-refresh"
          type="button"
          disabled={status === "loading"}
          onClick={() => setRefresh((value) => value + 1)}
        >
          به‌روزرسانی
        </button>
      )}

      {status === "loading" && <p role="status">در حال دریافت پاسخ‌ها…</p>}
      {status === "denied" && (
        <p role="status">برای دیدن پاسخ‌ها، لینک کامل را از برگزارکننده بگیرید.</p>
      )}
      {status === "error" && (
        <p role="alert">پاسخ‌ها بارگیری نشدند. دوباره تلاش کنید.</p>
      )}

      {status === "ready" && (
        <>
          <dl className="results-counts" aria-label="خلاصهٔ پاسخ‌ها">
            <div><dt>کل پاسخ‌ها</dt><dd>{numbers.format(responses.length)}</dd></div>
            <div><dt>بله</dt><dd>{numbers.format(yesCount)}</dd></div>
            <div><dt>خیر</dt><dd>{numbers.format(responses.length - yesCount)}</dd></div>
          </dl>

          {responses.length === 0 ? (
            <p>هنوز پاسخی ثبت نشده است.</p>
          ) : (
            <table className="results-table" aria-label="پاسخ‌های مهمانان">
              <thead>
                <tr>
                  <th scope="col">نام مهمان</th>
                  <th scope="col">پاسخ</th>
                  <th scope="col">آخرین ثبت</th>
                </tr>
              </thead>
              <tbody>
                {responses.map(({ name, answer, updatedAt }, index) => (
                  <tr key={`${updatedAt}-${index}`}>
                    <td><bdi>{name}</bdi></td>
                    <td>{answer === "yes" ? "بله" : "خیر"}</td>
                    <td><time dateTime={updatedAt}>{dates.format(new Date(updatedAt))}</time></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </section>
  );
}
