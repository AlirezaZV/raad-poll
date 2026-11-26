import { join } from "node:path";
import { Document, Font, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import {
  formatAnswer,
  formatCount,
  responseColumns,
  summarizeResponses,
} from "./results-format.mjs";

Font.register({
  family: "Nian",
  fonts: [
    { src: join(process.cwd(), "app/fonts/nian-regular.ttf"), fontWeight: 400 },
    { src: join(process.cwd(), "app/fonts/nian-bold.ttf"), fontWeight: 700 },
  ],
});

const styles = StyleSheet.create({
  page: {
    paddingTop: 166,
    paddingBottom: 36,
    paddingHorizontal: 36,
    fontFamily: "Nian",
    fontSize: 12,
    direction: "rtl",
    textAlign: "right",
    color: "#082239",
  },
  reportHeader: { position: "absolute", top: 34, left: 36, right: 36 },
  title: { fontSize: 22, fontWeight: 700, marginBottom: 7 },
  summary: { flexDirection: "row-reverse", marginBottom: 10, gap: 8 },
  count: {
    flex: 1,
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: "#edf5f6",
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },
  countValue: { fontSize: 16, fontWeight: 700 },
  row: { flexDirection: "row-reverse", alignItems: "stretch" },
  headerRow: { backgroundColor: "#102c44", color: "#ffffff", fontWeight: 700 },
  dataRow: { borderBottomWidth: 0.5, borderBottomColor: "#c8d7dc" },
  cell: { paddingVertical: 6, paddingHorizontal: 8, lineHeight: 1.3 },
  guest: { width: "53%" },
  answer: { width: "13%" },
  date: { width: "34%" },
  dateValue: { direction: "ltr" },
  empty: { paddingVertical: 10 },
});

const columnStyles = [styles.guest, styles.answer, styles.date];
const reportDates = new Intl.DateTimeFormat("fa-IR", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Tehran",
});

function formatReportDate(value) {
  const { year, month, day, hour, minute } = Object.fromEntries(
    reportDates.formatToParts(new Date(value)).map(({ type, value }) => [type, value]),
  );
  return `${year}/${month}/${day}\u00a0|\u00a0${hour}:${minute}`;
}

function formatGuestName(name) {
  return name.replace(/(\S{20})(?=\S)/gu, "$1\n").replaceAll(" ", "\u00a0\u200b");
}

function ReportRow({ cells, header = false }) {
  return (
    <View style={[styles.row, header ? styles.headerRow : styles.dataRow]} wrap={false}>
      {cells.map((value, index) => (
        <Text key={index} style={[styles.cell, columnStyles[index], !header && index === 2 ? styles.dateValue : {}]}>
          {value}
        </Text>
      ))}
    </View>
  );
}

export function createResultsPdf(responses) {
  return renderToBuffer(
    <Document title="پاسخ‌های رویداد رعد" language="fa-IR">
      <Page size="A4" style={styles.page}>
        <View fixed style={styles.reportHeader}>
          <Text style={styles.title}>پاسخ‌های رویداد رعد</Text>
          <View style={styles.summary}>
            {summarizeResponses(responses).map(({ label, count }) => (
              <View key={label} style={styles.count}>
                <Text>{label}</Text>
                <Text style={styles.countValue}>{formatCount(count)}</Text>
              </View>
            ))}
          </View>
          <ReportRow cells={responseColumns} header />
        </View>
        {responses.length === 0 && <Text style={styles.empty}>هنوز پاسخی ثبت نشده است.</Text>}
        {responses.map(({ name, answer, updatedAt }, index) => (
          <ReportRow
            key={index}
            cells={[formatGuestName(name), formatAnswer(answer), formatReportDate(updatedAt)]}
          />
        ))}
      </Page>
    </Document>,
  );
}
