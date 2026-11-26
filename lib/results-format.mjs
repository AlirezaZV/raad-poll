const numbers = new Intl.NumberFormat("fa-IR");
const dates = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Tehran",
});

export const responseColumns = ["نام مهمان", "پاسخ", "آخرین ثبت"];

export const resultExports = {
  xlsx: {
    label: "دانلود اکسل",
    filename: "raad-rsvps.xlsx",
    contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  },
  pdf: {
    label: "دانلود PDF",
    filename: "raad-rsvps.pdf",
    contentType: "application/pdf",
  },
};

export function summarizeResponses(responses) {
  const yes = responses.filter(({ answer }) => answer === "yes").length;
  return [
    { label: "کل پاسخ‌ها", count: responses.length },
    { label: "بله", count: yes },
    { label: "خیر", count: responses.length - yes },
  ];
}

export function formatCount(count) {
  return numbers.format(count);
}

export function formatAnswer(answer) {
  return answer === "yes" ? "بله" : "خیر";
}

export function formatResponseDate(updatedAt) {
  return dates.format(new Date(updatedAt));
}
