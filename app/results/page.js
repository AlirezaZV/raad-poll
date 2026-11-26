import ResultsView from "./results-view";
import "./results.css";

export const metadata = {
  title: "پاسخ‌های رویداد | رعد",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function ResultsPage() {
  return (
    <main className="results">
      <h1>پاسخ‌های رویداد</h1>
      <ResultsView />
    </main>
  );
}
