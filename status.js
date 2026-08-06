import strikePeriods from "./strike-periods.js";

const answer = document.querySelector("#answer");
const themeColor = document.querySelector('meta[name="theme-color"]');

function updateStatus() {
  const now = Date.now();
  const onStrike = strikePeriods.some(
    ({ start, end }) =>
      Date.parse(start) <= now && (end === null || now < Date.parse(end)),
  );

  answer.textContent = onStrike ? "Ja" : "Nein";
  document.documentElement.dataset.status = answer.textContent.toLowerCase();
  themeColor.content = onStrike ? "#ff4f29" : "#b9f227";
  document.title = `${answer.textContent} — Streikt die Saarbahn heute?`;
}

updateStatus();
setInterval(updateStatus, 10_000);
