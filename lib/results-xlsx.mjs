import writeXlsxFile from "write-excel-file/node";
import {
  formatAnswer,
  formatResponseDate,
  responseColumns,
  summarizeResponses,
} from "./results-format.mjs";

function header(value) {
  return { value, fontWeight: "bold", backgroundColor: "#102c44", textColor: "#ffffff", align: "right" };
}

export function createResultsXlsx(responses) {
  return writeXlsxFile([
    {
      sheet: "پاسخ‌ها",
      rightToLeft: true,
      stickyRowsCount: 1,
      columns: [{ width: 44 }, { width: 13 }, { width: 32 }],
      data: [
        responseColumns.map(header),
        ...responses.map(({ name, answer, updatedAt }) => [
          { value: name, type: String, align: "right", wrap: true },
          formatAnswer(answer),
          { value: formatResponseDate(updatedAt), align: "right" },
        ]),
      ],
    },
    {
      sheet: "خلاصه",
      rightToLeft: true,
      columns: [{ width: 22 }, { width: 13 }],
      data: [
        [header("شاخص"), header("تعداد")],
        ...summarizeResponses(responses).map(({ label, count }) => [label, count]),
      ],
    },
  ]).toBuffer();
}
