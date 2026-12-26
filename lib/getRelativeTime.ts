export function getRelativeTime(date: Date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError("Expected a valid Date instance.");
  }

  const diffSeconds = Math.round((date.getTime() - Date.now()) / 1000);

  // Within the same second
  if (diffSeconds === 0) {
    return {
      direction: "present",
      text: "now",
      formatted: "now",
      value: null,
      unit: null,
    };
  }

  const absSeconds = Math.abs(diffSeconds);
  const direction = diffSeconds > 0 ? "future" : "past";

  const divisions = [
    { unit: "second", seconds: 1 },
    { unit: "minute", seconds: 60 },
    { unit: "hour", seconds: 3600 },
    { unit: "day", seconds: 86400 },
    { unit: "month", seconds: 2629800 }, // 30.4375 days (average Gregorian month)
    { unit: "year", seconds: 31557600 }, // 365.25 days
  ];

  let chosen = divisions[0];
  for (const div of divisions) {
    if (absSeconds >= div.seconds) {
      chosen = div;
    } else {
      break;
    }
  }

  const value = Math.round(absSeconds / chosen.seconds);
  const unitLabel = value === 1 ? chosen.unit : `${chosen.unit}s`;
  const text = `${value} ${unitLabel}`;
  const formatted = direction === "future" ? `in ${text}` : `${text} ago`;

  return {
    direction,
    text,
    formatted,
    value,
    unit: chosen.unit,
  };
}