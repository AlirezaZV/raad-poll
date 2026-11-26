"use client";

import { useEffect, useState } from "react";
import {
  formatAnswer,
  formatCount,
  formatResponseDate,
  responseColumns,
  resultExports,
  summarizeResponses,
} from "../../lib/results-format.mjs";

function fetchResults(token, { format, signal } = {}) {
  return fetch(format ? `/api/results?format=${format}` : "/api/results", {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
    signal,
  });
}

export default function ResultsView() {
  const [refresh, setRefresh] = useState(0);
  const [state, setState] = useState({ status: "loading" });
  const [exporting, setExporting] = useState(null);
  const [downloadError, setDownloadError] = useState(false);

  useEffect(() => {
    let request;

    async function loadResults() {
      request?.abort();
      request = new AbortController();
      const { signal } = request;
      const token = window.location.hash.slice(1);
      setDownloadError(false);

      if (!/^[0-9a-f]{64}$/.test(token)) {
        setState({ status: "denied" });
        return;
      }

      setState({ status: "loading" });

      try {
        const response = await fetchResults(token, { signal });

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

  async function downloadResults(format) {
    const hash = window.location.hash;
    setExporting(format);
    setDownloadError(false);

    try {
      const response = await fetchResults(hash.slice(1), { format });
      if (response.status === 401) {
        if (window.location.hash === hash) setState({ status: "denied" });
        return;
      }
      if (!response.ok) throw new Error("Download unavailable");

      const file = await response.blob();
      if (window.location.hash !== hash) return;

      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = resultExports[format].filename;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      if (window.location.hash === hash) setDownloadError(true);
    } finally {
      setExporting(null);
    }
  }

  const { status, responses } = state;

  return (
    <section className="results-panel" aria-busy={status === "loading"}>
      {status !== "denied" && (
        <div className="results-actions">
          {status === "ready" && Object.entries(resultExports).map(([format, { label }]) => (
            <button
              key={format}
              className="results-action"
              type="button"
              disabled={exporting !== null}
              onClick={() => downloadResults(format)}
            >
              {exporting === format ? "در حال آماده‌سازی…" : label}
            </button>
          ))}
          <button
            className="results-action"
            type="button"
            disabled={status === "loading" || exporting !== null}
            onClick={() => setRefresh((value) => value + 1)}
          >
            به‌روزرسانی
          </button>
        </div>
      )}

      {status === "loading" && <p role="status">در حال دریافت پاسخ‌ها…</p>}
      {status === "denied" && (
        <p role="status">برای دیدن پاسخ‌ها، لینک کامل را از برگزارکننده بگیرید.</p>
      )}
      {status === "error" && (
        <p role="alert">پاسخ‌ها بارگیری نشدند. دوباره تلاش کنید.</p>
      )}
      {status === "ready" && downloadError && (
        <p role="alert">دانلود انجام نشد. دوباره تلاش کنید.</p>
      )}

      {status === "ready" && (
        <>
          <dl className="results-counts" aria-label="خلاصهٔ پاسخ‌ها">
            {summarizeResponses(responses).map(({ label, count }) => (
              <div key={label}><dt>{label}</dt><dd>{formatCount(count)}</dd></div>
            ))}
          </dl>

          {responses.length === 0 ? (
            <p>هنوز پاسخی ثبت نشده است.</p>
          ) : (
            <table className="results-table" aria-label="پاسخ‌های مهمانان">
              <thead>
                <tr>
                  {responseColumns.map((column) => <th key={column} scope="col">{column}</th>)}
                </tr>
              </thead>
              <tbody>
                {responses.map(({ name, answer, updatedAt }, index) => (
                  <tr key={`${updatedAt}-${index}`}>
                    <td><bdi>{name}</bdi></td>
                    <td>{formatAnswer(answer)}</td>
                    <td><time dateTime={updatedAt}>{formatResponseDate(updatedAt)}</time></td>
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
