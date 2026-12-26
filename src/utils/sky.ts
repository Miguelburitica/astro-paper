import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import config from "@/config";
import { resolveTimezone } from "./resolveTimezone";

dayjs.extend(utc);
dayjs.extend(timezone);

type RGB = [number, number, number];

export type Sky = {
  /** Local time of writing, e.g. "21:41" */
  time: string;
  /** Position in the day, from 0 (midnight) to 100 (next midnight) */
  dayPercent: number;
  /** CSS gradient. Its text area (the top 78%) is readable with `ink`. */
  gradient: string;
  /** Text colour for anything placed on the gradient */
  ink: string;
  /** Colour of the day strip at this time, and its text colour */
  stripColor: string;
  stripInk: string;
};

const NIGHT_INK = "#0b1230";
const DAY_INK = "#ffffff";

/** The sky seen from top to horizon, by hour. */
const SKY_STOPS: [hour: number, top: string, middle: string, low: string][] = [
  [0, "#0b1230", "#1c2358", "#262e69"],
  [4.5, "#131a44", "#2c2f6b", "#4a4583"],
  [6, "#2c2c66", "#7a4a7c", "#e39a78"],
  [7, "#3b3670", "#a9566a", "#f0bd8f"],
  [8.5, "#5b9fce", "#a5cfe6", "#f7dfc4"],
  [12, "#5fabdf", "#9accec", "#dff0f6"],
  [16.5, "#7fb3d9", "#f0d29a", "#f6ddb0"],
  [17.75, "#5b3f80", "#b4536a", "#f0935a"],
  [19, "#2a2a66", "#5d3f7d", "#b86a78"],
  [20, "#161c4c", "#2b2f6e", "#453f80"],
  [24, "#0b1230", "#1c2358", "#262e69"],
];

/** The whole day laid out left to right, used on the home page. */
const STRIP_STOPS: [hour: number, color: string][] = [
  [0, "#0b1230"],
  [4, "#161c48"],
  [5.4, "#4a3f78"],
  [6.3, "#d9806c"],
  [7.4, "#f2c391"],
  [9, "#a9d3ea"],
  [12, "#6db6e6"],
  [15, "#8cc4e8"],
  [16.8, "#f2cf8e"],
  [17.9, "#e98658"],
  [18.9, "#7a4a86"],
  [20.3, "#222a63"],
  [24, "#0b1230"],
];

export const DAY_STRIP_GRADIENT = `linear-gradient(90deg, ${STRIP_STOPS.map(
  ([hour, color]) => `${color} ${((hour / 24) * 100).toFixed(1)}%`
).join(", ")})`;

const toRgb = (hex: string): RGB => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];

const toHex = (rgb: RGB) =>
  `#${rgb.map(c => Math.round(c).toString(16).padStart(2, "0")).join("")}`;

const mix = (a: string, b: string, amount: number) => {
  const [from, to] = [toRgb(a), toRgb(b)];
  return toHex(from.map((c, i) => c + (to[i] - c) * amount) as RGB);
};

const luminance = (hex: string) => {
  const [r, g, b] = toRgb(hex).map(c => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const bestInk = (...colors: string[]) => {
  const worst = (ink: string) => Math.min(...colors.map(c => contrast(c, ink)));
  return worst(DAY_INK) >= worst(NIGHT_INK) ? DAY_INK : NIGHT_INK;
};

/** Nudges a sky colour away from the text colour until text on it reads well. */
const readable = (color: string, ink: string) => {
  const away = ink === DAY_INK ? "#000000" : "#ffffff";
  let result = color;
  while (contrast(result, ink) < 4.6) result = mix(result, away, 0.05);
  return result;
};

function between<T extends [number, ...string[]]>(stops: T[], hour: number) {
  const next = Math.max(
    1,
    stops.findIndex(([h]) => h >= hour)
  );
  const [from, to] = [stops[next - 1], stops[next]];
  const amount = (hour - from[0]) / (to[0] - from[0]);
  return from
    .slice(1)
    .map((color, i) => mix(color as string, to[i + 1] as string, amount));
}

/** The sky at the moment a post was written, in the site (or post) timezone. */
export function getSky(date: Date, postTimezone?: string): Sky {
  const local = dayjs(date).tz(
    resolveTimezone(postTimezone ?? config.site.timezone)
  );
  const hour = local.hour() + local.minute() / 60;

  const [top, middle, low] = between(SKY_STOPS, hour);
  const ink = bestInk(top, middle);
  const [stripColor] = between(STRIP_STOPS, hour);
  const stripInk = bestInk(stripColor);

  return {
    time: local.format("HH:mm"),
    dayPercent: Number(((hour / 24) * 100).toFixed(2)),
    gradient: `linear-gradient(${readable(top, ink)}, ${readable(middle, ink)} 78%, ${low})`,
    ink,
    stripColor: readable(stripColor, stripInk),
    stripInk,
  };
}
