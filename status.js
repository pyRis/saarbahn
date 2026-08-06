import strikePeriods from "./strike-periods.js";

const dateParts = Object.fromEntries(
  new Intl.DateTimeFormat("de-DE", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .formatToParts(new Date())
    .map(({ type, value }) => [type, value]),
);
const today = `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
const onStrike = strikePeriods.some(
  ({ start, end }) => start <= today && today <= end,
);
const answer = document.querySelector("#answer");

answer.textContent = onStrike ? "Ja" : "Nein";
document.documentElement.dataset.status = answer.textContent.toLowerCase();
document.querySelector('meta[name="theme-color"]').content = onStrike
  ? "#ff4f29"
  : "#b9f227";
document.title = `${answer.textContent} — Streikt die Saarbahn heute?`;
