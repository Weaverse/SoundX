const MINUTE_MS = 60_000;
const DAY_MS = 86_400_000;

function offsetMinutes(formatter: Intl.DateTimeFormat, timestamp: number) {
  let offset = formatter
    .formatToParts(timestamp)
    .find((part) => part.type === "timeZoneName")?.value;
  if (offset === "GMT") return 0;

  let match = offset?.match(/^GMT([+-])(\d{2}):(\d{2})$/);
  if (!match) return NaN;
  return (
    (match[1] === "-" ? -1 : 1) * (Number(match[2]) * 60 + Number(match[3]))
  );
}

export function resolveCountdownDeadline(
  endDate: string | number,
  endTime: string,
  timeZone: string,
) {
  // Studio's datepicker returns milliseconds. Use its UTC calendar date,
  // then apply the separate campaign time and time zone.
  let date = typeof endDate === "number" ? new Date(endDate) : null;
  let day =
    date && Number.isFinite(date.getTime())
      ? date.toISOString().slice(0, 10)
      : typeof endDate === "string"
        ? endDate.trim()
        : "";
  let time = typeof endTime === "string" ? endTime.trim() : "";
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(day) ||
    !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)
  ) {
    return null;
  }

  let wallTime = Date.parse(`${day}T${time}:00Z`);
  if (
    !Number.isFinite(wallTime) ||
    new Date(wallTime).toISOString().slice(0, 10) !== day
  ) {
    return null;
  }

  try {
    let formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      timeZoneName: "longOffset",
    });
    // Try offsets on both sides of a clock change. A skipped time has no
    // candidate. If the clock repeats, use the first occurrence.
    let candidates = [wallTime - DAY_MS, wallTime, wallTime + DAY_MS]
      .map((sample) => wallTime - offsetMinutes(formatter, sample) * MINUTE_MS)
      .filter(
        (candidate) =>
          Number.isFinite(candidate) &&
          candidate + offsetMinutes(formatter, candidate) * MINUTE_MS ===
            wallTime,
      );
    return candidates.length ? Math.min(...candidates) : null;
  } catch {
    return null;
  }
}

export function countdownUnits(seconds: number, showDays: boolean) {
  let hours = Math.floor(seconds / 3600);
  return {
    days: Math.floor(hours / 24),
    hours: showDays ? hours % 24 : hours,
    minutes: Math.floor(seconds / 60) % 60,
    seconds: seconds % 60,
  };
}
