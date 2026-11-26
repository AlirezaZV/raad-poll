"use client";

import { useEffect, useRef, useState } from "react";

const storageKey = "raad-invitation-rsvp";
const saveError = "ثبت پاسخ انجام نشد. لطفاً دوباره تلاش کنید.";
const choices = [
  { value: "yes", label: "بله، می‌آیم" },
  { value: "no", label: "خیر، نمی‌آیم" },
];

function rememberResponse(response) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(response));
  } catch {
    // The form still works when the browser blocks local storage.
  }
}

export default function RsvpForm() {
  const responseId = useRef(null);
  const submissionInProgress = useRef(false);
  const [name, setName] = useState("");
  const [answer, setAnswer] = useState("");
  const [savedAnswer, setSavedAnswer] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (typeof saved?.id !== "string" || !/^[a-f0-9]{32}$/.test(saved.id)) return;

      responseId.current = saved.id;
      if (typeof saved.name === "string" && choices.some(({ value }) => value === saved.answer)) {
        setName(saved.name);
        setAnswer(saved.answer);
        setSavedAnswer(saved.answer);
      }
    } catch {
      // Invalid or inaccessible browser data leaves the form empty.
    }
  }, []);

  async function submitResponse(event) {
    event.preventDefault();
    if (submissionInProgress.current) return;

    const guestName = name.trim();
    if (!guestName) {
      setError("لطفاً نام و نام خانوادگی خود را وارد کنید.");
      return;
    }

    submissionInProgress.current = true;
    setPending(true);
    setError("");

    try {
      if (!responseId.current) {
        responseId.current = Array.from(
          crypto.getRandomValues(new Uint8Array(16)),
          (byte) => byte.toString(16).padStart(2, "0"),
        ).join("");
        rememberResponse({ id: responseId.current });
      }

      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: responseId.current, name: guestName, answer }),
      });
      const result = await response.json();

      if (!response.ok) {
        setError(result.error || saveError);
        return;
      }

      setName(guestName);
      setSavedAnswer(answer);
      rememberResponse({ id: responseId.current, name: guestName, answer });
    } catch {
      setError(saveError);
    } finally {
      submissionInProgress.current = false;
      setPending(false);
    }
  }

  const savedChoice = choices.find(({ value }) => value === savedAnswer);

  return (
    <form className="rsvp-form" onSubmit={submitResponse} aria-busy={pending}>
      <div className="rsvp-name">
        <label htmlFor="guest-name">نام و نام خانوادگی</label>
        <input
          id="guest-name"
          name="name"
          autoComplete="name"
          dir="auto"
          maxLength={100}
          value={name}
          onChange={(event) => setName(event.target.value)}
          disabled={pending}
          required
        />
      </div>

      <fieldset className="rsvp-choices" disabled={pending}>
        <legend>آیا در رویداد شرکت می‌کنید؟</legend>
        <div className="rsvp-options">
          {choices.map(({ value, label }) => (
            <label className="rsvp-option" key={value}>
              <input
                type="radio"
                name="answer"
                value={value}
                checked={answer === value}
                onChange={(event) => setAnswer(event.target.value)}
                required
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <button className="rsvp-submit" type="submit" disabled={pending}>
        {pending ? "در حال ثبت…" : savedChoice ? "به‌روزرسانی پاسخ" : "ثبت پاسخ"}
      </button>
      <div className="rsvp-status" role="status">
        {savedChoice && !error && `پاسخ شما ثبت شد: ${savedChoice.label}`}
      </div>
      {error && <p className="rsvp-error" role="alert">{error}</p>}
    </form>
  );
}
