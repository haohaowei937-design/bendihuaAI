import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { DEFAULT_DATA } from "./seedData.js";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function mergeInspirationCases(rawCases) {
  if (!Array.isArray(rawCases)) return clone(DEFAULT_DATA.inspirationCases);

  const casesById = new Map();
  for (const item of DEFAULT_DATA.inspirationCases) {
    casesById.set(item.id, clone(item));
  }
  for (const item of rawCases) {
    if (item?.id) {
      casesById.set(item.id, clone(item));
    }
  }

  return Array.from(casesById.values());
}

function mergeWithDefaults(rawData) {
  return {
    ...clone(DEFAULT_DATA),
    ...rawData,
    merchantProfile: rawData?.merchantProfile ?? clone(DEFAULT_DATA.merchantProfile),
    historyItems: Array.isArray(rawData?.historyItems) ? rawData.historyItems : [],
    generations: Array.isArray(rawData?.generations) ? rawData.generations : [],
    inspirationCases: mergeInspirationCases(rawData?.inspirationCases)
  };
}

export function createDataStore(options = {}) {
  const filePath = options.filePath ?? join(process.cwd(), ".local-data", "api-data.json");
  let cachedData;

  async function loadData() {
    if (cachedData) return cachedData;

    try {
      const fileContent = await readFile(filePath, "utf8");
      cachedData = mergeWithDefaults(JSON.parse(fileContent));
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
      cachedData = clone(DEFAULT_DATA);
      await saveData(cachedData);
    }

    return cachedData;
  }

  async function saveData(data) {
    await mkdir(dirname(filePath), { recursive: true });
    const tempPath = `${filePath}.tmp`;
    await writeFile(tempPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
    await rename(tempPath, filePath);
  }

  return {
    async getMerchantProfile() {
      const data = await loadData();
      return clone(data.merchantProfile);
    },

    async saveMerchantProfile(profile) {
      const data = await loadData();
      data.merchantProfile = clone(profile);
      await saveData(data);
      return clone(data.merchantProfile);
    },

    async listHistoryItems(type) {
      const data = await loadData();
      const items = type
        ? data.historyItems.filter((item) => item.type === type)
        : data.historyItems;
      return clone(items);
    },

    async saveHistoryItem(item) {
      const data = await loadData();
      data.historyItems = [
        clone(item),
        ...data.historyItems.filter((existingItem) => existingItem.id !== item.id)
      ];
      await saveData(data);
      return clone(item);
    },

    async listGenerations() {
      const data = await loadData();
      return clone(data.generations);
    },

    async saveGeneration(generation) {
      const data = await loadData();
      data.generations = [
        clone(generation),
        ...data.generations.filter((item) => item.id !== generation.id)
      ];
      await saveData(data);
      return clone(generation);
    },

    async listInspirationCases() {
      const data = await loadData();
      return clone(
        data.inspirationCases.filter((item) => item.status === "published")
      );
    }
  };
}
