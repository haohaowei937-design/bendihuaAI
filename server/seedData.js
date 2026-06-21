import { DEMO_INSPIRATION_CASES } from "./inspirationCases.js";

export const SUPPORTED_INDUSTRY_IDS = [
  "coffee",
  "women-clothing",
  "kids-clothing"
];

export const HISTORY_ITEM_TYPES = ["image", "text", "work"];

export const HISTORY_SOURCES = [
  "today",
  "content-generator",
  "image-studio",
  "inspiration-copy"
];

export const DEFAULT_DATA = {
  schemaVersion: 1,
  merchantProfile: {
    storeName: "未命名小店",
    industryId: "coffee"
  },
  historyItems: [],
  generations: [],
  inspirationCases: DEMO_INSPIRATION_CASES
};
