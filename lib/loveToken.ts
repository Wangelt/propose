import {
  ACTIVITY_OPTIONS,
  FOOD_OPTIONS,
  fortuneForId,
  type DatePlanInput,
} from "@/lib/constants";

function escapeXml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(isoDate: string) {
  if (!isoDate?.trim()) return "Date to be chosen";
  try {
    return new Date(`${isoDate}T12:00:00`).toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return isoDate;
  }
}

function formatTime(time: string) {
  if (!time?.trim()) return "Time to be chosen";
  try {
    const [h, m] = time.split(":").map(Number);
    const d = new Date();
    d.setHours(h, m, 0, 0);
    return d.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return time;
  }
}

function formatFilledOn(d = new Date()) {
  return d.toLocaleString(undefined, {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function wrapText(text: string, max = 42) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (next.length > max) {
      if (line) lines.push(line);
      line = w;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 4);
}

export function buildLoveTokenSvg(plan: DatePlanInput, ticketId?: string) {
  const food = FOOD_OPTIONS.find((f) => f.id === plan.foodChoice);
  const activity = ACTIVITY_OPTIONS.find((a) => a.id === plan.activityChoice);
  const code = (ticketId ?? "DATE").slice(-8).toUpperCase();
  const fortune = fortuneForId(ticketId);
  const fortuneLines = wrapText(fortune, 40);

  const dateOnly = escapeXml(formatDate(plan.selectedDate));
  const timeOnly = escapeXml(formatTime(plan.selectedTime));
  const dateAndTime = escapeXml(
    `${formatDate(plan.selectedDate)}  ·  ${formatTime(plan.selectedTime)}`,
  );
  const filledOn = escapeXml(formatFilledOn());
  const rawDate = escapeXml(plan.selectedDate || "—");
  const foodLabel = escapeXml(
    `${food?.emoji ?? "🍽️"} ${food?.label ?? plan.foodChoice}`,
  );
  const activityLabel = escapeXml(
    `${activity?.emoji ?? "✨"} ${activity?.label ?? plan.activityChoice}`,
  );

  const fortuneSvg = fortuneLines
    .map(
      (l, i) =>
        `<text x="400" y="${955 + i * 26}" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-style="italic" fill="#9f1239">${escapeXml(l)}</text>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1140" viewBox="0 0 800 1140">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff1f2"/>
      <stop offset="55%" stop-color="#ffe4e6"/>
      <stop offset="100%" stop-color="#fecdd3"/>
    </linearGradient>
    <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e11d48"/>
      <stop offset="100%" stop-color="#fb7185"/>
    </linearGradient>
    <linearGradient id="dateCard" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff1f2"/>
      <stop offset="100%" stop-color="#ffe4e6"/>
    </linearGradient>
  </defs>

  <rect width="800" height="1140" fill="url(#bg)"/>
  <rect x="36" y="36" width="728" height="1068" rx="36" fill="#fffafb" stroke="#fda4af" stroke-width="3"/>
  <rect x="56" y="56" width="688" height="1028" rx="28" fill="none" stroke="#fecdd3" stroke-width="1.5" stroke-dasharray="8 8"/>

  <text x="400" y="115" text-anchor="middle" font-size="42">💕</text>
  <text x="400" y="160" text-anchor="middle" font-family="Georgia, serif" font-size="20" letter-spacing="6" fill="#e11d48">TOKEN OF LOVE</text>
  <text x="400" y="215" text-anchor="middle" font-family="Georgia, serif" font-size="40" fill="#4c0519">Our Date Promise</text>
  <text x="400" y="252" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-style="italic" fill="#be123c">Admission: Forever · Ticket #${escapeXml(code)}</text>

  <rect x="120" y="280" width="560" height="6" rx="3" fill="url(#ribbon)"/>

  <!-- Filled date highlight card -->
  <rect x="110" y="310" width="580" height="150" rx="24" fill="url(#dateCard)" stroke="#fda4af" stroke-width="2"/>
  <text x="400" y="350" text-anchor="middle" font-family="Georgia, serif" font-size="14" letter-spacing="4" fill="#e11d48">THE DATE WE FILLED IN</text>
  <text x="400" y="395" text-anchor="middle" font-family="Georgia, serif" font-size="28" fill="#4c0519">${dateOnly}</text>
  <text x="400" y="435" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#be123c">${timeOnly}</text>

  <text x="140" y="510" font-family="Georgia, serif" font-size="15" fill="#e11d48">FULL SCHEDULE</text>
  <text x="140" y="545" font-family="Georgia, serif" font-size="22" fill="#4c0519">${dateAndTime}</text>
  <text x="140" y="575" font-family="Georgia, serif" font-size="14" fill="#fb7185">Calendar date: ${rawDate}</text>

  <text x="140" y="630" font-family="Georgia, serif" font-size="15" fill="#e11d48">FEAST</text>
  <text x="140" y="665" font-family="Georgia, serif" font-size="24" fill="#4c0519">${foodLabel}</text>

  <text x="140" y="720" font-family="Georgia, serif" font-size="15" fill="#e11d48">US</text>
  <text x="140" y="755" font-family="Georgia, serif" font-size="24" fill="#4c0519">${activityLabel}</text>

  <text x="140" y="810" font-family="Georgia, serif" font-size="15" fill="#e11d48">PROMISED / FILLED ON</text>
  <text x="140" y="845" font-family="Georgia, serif" font-size="20" fill="#4c0519">${filledOn}</text>

  <rect x="120" y="875" width="560" height="2" fill="#fecdd3"/>

  <text x="400" y="920" text-anchor="middle" font-family="Georgia, serif" font-size="15" letter-spacing="4" fill="#e11d48">A NOTE FOR YOU</text>
  ${fortuneSvg}

  <text x="400" y="1045" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-style="italic" fill="#9f1239">Keep this close. I meant every click.</text>
  <text x="400" y="1080" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#fb7185">Made with a ridiculous amount of affection 💖</text>
</svg>`;
}

export function downloadLoveToken(plan: DatePlanInput, ticketId?: string) {
  const svg = buildLoveTokenSvg(plan, ticketId);
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `love-token-${(ticketId ?? "date").slice(-6)}.svg`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
