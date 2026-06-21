import { createServer } from "node:http";
import {
  HISTORY_ITEM_TYPES,
  HISTORY_SOURCES,
  SUPPORTED_INDUSTRY_IDS
} from "./seedData.js";
import { generateTextContent } from "./textGeneration.js";
import { createTextModelClient } from "./textModelClient.js";

const JSON_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET,PUT,POST,OPTIONS",
  "access-control-allow-headers": "content-type",
  "content-type": "application/json; charset=utf-8"
};

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, JSON_HEADERS);
  response.end(JSON.stringify(body));
}

function sendSuccess(response, data, statusCode = 200) {
  sendJson(response, statusCode, { ok: true, data });
}

function sendError(response, statusCode, code, message) {
  sendJson(response, statusCode, {
    ok: false,
    error: {
      code,
      message
    }
  });
}

async function readJsonBody(request) {
  const chunks = [];
  for await (const chunk of request) {
    chunks.push(chunk);
  }

  const bodyText = Buffer.concat(chunks).toString("utf8").trim();
  if (!bodyText) return {};
  return JSON.parse(bodyText);
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isOptionalString(value) {
  return value === undefined || typeof value === "string";
}

function validateMerchantProfile(value) {
  if (!isPlainObject(value)) return "店铺资料必须是一个对象。";
  if (typeof value.storeName !== "string" || value.storeName.trim() === "") {
    return "店名不能为空。";
  }
  if (!SUPPORTED_INDUSTRY_IDS.includes(value.industryId)) {
    return "行业暂时只支持 coffee、women-clothing、kids-clothing。";
  }

  const optionalFields = [
    "address",
    "phone",
    "wechatId",
    "qrCodeAssetId",
    "businessHours",
    "landmark"
  ];
  const invalidField = optionalFields.find((field) => !isOptionalString(value[field]));
  if (invalidField) return `${invalidField} 必须是字符串。`;

  return null;
}

function validateHistoryItem(value) {
  if (!isPlainObject(value)) return "历史记录必须是一个对象。";
  if (typeof value.id !== "string" || value.id.trim() === "") return "id 不能为空。";
  if (!HISTORY_ITEM_TYPES.includes(value.type)) {
    return "type 只能是 image、text 或 work。";
  }
  if (typeof value.title !== "string" || value.title.trim() === "") {
    return "title 不能为空。";
  }
  if (Number.isNaN(Date.parse(value.createdAt))) {
    return "createdAt 必须是有效时间。";
  }
  if (!HISTORY_SOURCES.includes(value.source)) {
    return "source 不是当前支持的来源。";
  }
  return null;
}

export function createApiServer({
  dataStore,
  logger = console,
  textModelClient = createTextModelClient()
}) {
  return createServer(async (request, response) => {
    try {
      response.setHeader("access-control-allow-origin", "*");
      response.setHeader("access-control-allow-methods", "GET,PUT,POST,OPTIONS");
      response.setHeader("access-control-allow-headers", "content-type");

      if (request.method === "OPTIONS") {
        response.writeHead(204);
        response.end();
        return;
      }

      const url = new URL(request.url ?? "/", "http://127.0.0.1");

      if (request.method === "GET" && url.pathname === "/api/health") {
        sendSuccess(response, { status: "ok" });
        return;
      }

      if (request.method === "GET" && url.pathname === "/api/merchant-profile") {
        sendSuccess(response, await dataStore.getMerchantProfile());
        return;
      }

      if (request.method === "PUT" && url.pathname === "/api/merchant-profile") {
        const body = await readJsonBody(request);
        const validationError = validateMerchantProfile(body);
        if (validationError) {
          sendError(response, 400, "INVALID_MERCHANT_PROFILE", validationError);
          return;
        }
        sendSuccess(response, await dataStore.saveMerchantProfile(body));
        return;
      }

      if (request.method === "GET" && url.pathname === "/api/history-items") {
        const type = url.searchParams.get("type") ?? undefined;
        if (type && !HISTORY_ITEM_TYPES.includes(type)) {
          sendError(response, 400, "INVALID_HISTORY_TYPE", "type 只能是 image、text 或 work。");
          return;
        }
        sendSuccess(response, await dataStore.listHistoryItems(type));
        return;
      }

      if (request.method === "POST" && url.pathname === "/api/history-items") {
        const body = await readJsonBody(request);
        const validationError = validateHistoryItem(body);
        if (validationError) {
          sendError(response, 400, "INVALID_HISTORY_ITEM", validationError);
          return;
        }
        sendSuccess(response, await dataStore.saveHistoryItem(body), 201);
        return;
      }

      if (request.method === "GET" && url.pathname === "/api/inspiration-cases") {
        sendSuccess(response, await dataStore.listInspirationCases());
        return;
      }

      if (request.method === "POST" && url.pathname === "/api/generations/text") {
        const body = await readJsonBody(request);
        const result = await generateTextContent({
          inputJson: body,
          dataStore,
          textModelClient
        });
        if (result.ok) {
          sendSuccess(response, result.data, result.statusCode);
          return;
        }
        sendError(response, result.statusCode, result.code, result.message);
        return;
      }

      sendError(response, 404, "NOT_FOUND", "没有找到这个接口。");
    } catch (error) {
      logger.error(error);
      if (error instanceof SyntaxError) {
        sendError(response, 400, "INVALID_JSON", "请求体不是有效 JSON。");
        return;
      }
      sendError(response, 500, "INTERNAL_ERROR", "后端接口暂时不可用。");
    }
  });
}
