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

const NIGHT_INK = "#1a0f1f";
const DAY_INK = "#ffffff";

/**
 * The sky seen from top to horizon, by hour. One family of colour all day: plum
 * at night, rose at dawn, butter at noon, ember at sunset. No blues on purpose.
 */
const SKY_STOPS: [hour: number, top: string, middle: string, low: string][] = [
  [0, "#1f1126", "#33193a", "#4d2650"],
  [4.5, "#2a1530", "#54264d", "#8a3d5e"],
  [6, "#4a2348", "#a04462", "#ee9f86"],
  [7, "#6a2d54", "#c65f6c", "#f8c49c"],
  [8.5, "#f3b795", "#f8d3ae", "#fbe8cb"],
  [12, "#f3d58f", "#f8e4b4", "#fbeecb"],
  [16.5, "#f2b95a", "#f6cd7a", "#fae3ae"],
  [17.75, "#8e2f4e", "#cf5038", "#f3a04a"],
  [19, "#4a2146", "#8e2f4e", "#d9603f"],
  [20, "#2e1734", "#5a2a4e", "#8e3a56"],
  [24, "#1f1126", "#33193a", "#4d2650"],
];

/** The whole day laid out left to right, used on the home page. */
const STRIP_STOPS: [hour: number, color: string][] = [
  [0, "#1a0f1f"],
  [4, "#2a1530"],
  [5.4, "#5a2a4e"],
  [6.3, "#b5506a"],
  [7.4, "#ee9f86"],
  [9, "#f8d3ae"],
  [12, "#f9ecc9"],
  [15, "#f7d98c"],
  [16.8, "#f2ae4e"],
  [17.9, "#e06a3a"],
  [18.9, "#9c3350"],
  [20.3, "#43203f"],
  [24, "#1a0f1f"],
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
