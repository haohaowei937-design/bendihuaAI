import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createDataStore } from "../dataStore.js";
import { generateTextContent } from "../textGeneration.js";

let tempDir;

describe("text generation prompt", () => {
  afterEach(async () => {
    if (tempDir) {
      await rm(tempDir, { force: true, recursive: true });
      tempDir = undefined;
    }
  });

  it("includes a strict JSON template for social note output", async () => {
    tempDir = await mkdtemp(join(tmpdir(), "bendihua-prompt-"));
    const dataStore = createDataStore({
      filePath: join(tempDir, "api-data.json")
    });
    const textModelClient = {
      generateText: vi.fn(async () => ({
        schemaVersion: "text_generation_output.v1",
        channelId: "rednote",
        industryId: "coffee",
        contentTypeId: "new-arrival",
        content: {
          titles: ["新品上新", "榕城拿铁新品", "今天来喝这杯"],
          body: "今天店里上新一杯榛果拿铁，适合下午想喝点香气的客人。",
          coverTexts: ["榛果拿铁上新", "下午茶新选择", "到店直接点"],
          hashtags: [
            "本地生活",
            "揭阳探店",
            "咖啡店",
            "新品上新",
            "下午茶",
            "榕城咖啡",
            "小店日常",
            "店主推荐"
          ],
          imageSuggestions: ["首图拍榛果拿铁近景，第二张拍店内角落。"]
        }
      }))
    };

    const result = await generateTextContent({
      dataStore,
      textModelClient,
      inputJson: {
        industryId: "coffee",
        channelId: "rednote",
        contentTypeId: "new-arrival",
        styleId: "seeding",
        quickInput: "新品榛果拿铁，适合下午茶",
        supplements: {
          productName: "榛果拿铁",
          price: "22元",
          sellingPoints: "榛果香明显，口感顺，不会太甜",
          campaign: "",
          targetCustomer: "附近上班族和下午茶顾客",
          ownerNote: "想说得自然一点"
        },
        imageAssetIds: [],
        source: {
          type: "content-generator"
        },
        outputFormat: "structured_json_v1",
        imageRecognitionEnabled: false
      }
    });

    expect(result.ok).toBe(true);
    expect(textModelClient.generateText).toHaveBeenCalledTimes(1);
    const prompt = textModelClient.generateText.mock.calls[0][0].prompt;
    expect(prompt).toContain("只允许输出一个 JSON 对象");
    expect(prompt).toContain('"schemaVersion": "text_generation_output.v1"');
    expect(prompt).toContain('"channelId": "rednote"');
    expect(prompt).toContain('"industryId": "coffee"');
    expect(prompt).toContain('"contentTypeId": "new-arrival"');
    expect(prompt).toContain('"titles": ["标题 1", "标题 2", "标题 3"]');
    expect(prompt).toContain('"coverTexts": ["封面文字 1", "封面文字 2", "封面文字 3"]');
    expect(prompt).toContain(
      '"hashtags": ["话题1", "话题2", "话题3", "话题4", "话题5", "话题6", "话题7", "话题8"]'
    );
  });

  it("adds coffee shop quality guidance for local, non-advertising copy", async () => {
    tempDir = await mkdtemp(join(tmpdir(), "bendihua-prompt-"));
    const dataStore = createDataStore({
      filePath: join(tempDir, "api-data.json")
    });
    const textModelClient = {
      generateText: vi.fn(async () => ({
        schemaVersion: "text_generation_output.v1",
        channelId: "rednote",
        industryId: "coffee",
        contentTypeId: "store-daily",
        content: {
          titles: ["雨天来杯热拿铁", "店里这个角落很适合发呆", "下午路过喝一杯"],
          body: "今天雨停了一会儿，店里靠窗的位置刚好有光。想喝点不苦的，可以试试热拿铁。",
          coverTexts: ["雨天热拿铁", "靠窗坐一会", "下午路过喝"],
          hashtags: [
            "本地生活",
            "揭阳咖啡",
            "咖啡店日常",
            "下午茶",
            "雨天咖啡",
            "榕城小店",
            "店主日常",
            "同城探店"
          ],
          imageSuggestions: ["拍靠窗座位和热拿铁近景，不要做成硬广海报。"]
        }
      }))
    };

    const result = await generateTextContent({
      dataStore,
      textModelClient,
      inputJson: {
        industryId: "coffee",
        channelId: "rednote",
        contentTypeId: "store-daily",
        styleId: "natural",
        quickInput: "今天雨后店里很舒服，想发一条店内日常",
        supplements: {
          productName: "热拿铁",
          price: "20元",
          sellingPoints: "咖啡味顺，适合雨天坐一会",
          campaign: "",
          targetCustomer: "附近想找地方休息的顾客",
          ownerNote: "不要写得像广告"
        },
        imageAssetIds: [],
        source: {
          type: "content-generator"
        },
        outputFormat: "structured_json_v1",
        imageRecognitionEnabled: false
      }
    });

    expect(result.ok).toBe(true);
    const prompt = textModelClient.generateText.mock.calls[0][0].prompt;
    expect(prompt).toContain("咖啡店文案要写出时间、天气、香气、口感和到店场景");
    expect(prompt).toContain("小红书咖啡文案要使用克制感官细节");
    expect(prompt).toContain("风味词不要超过 3 个");
    expect(prompt).toContain("店内日常不要强卖产品");
    expect(prompt).toContain("不要使用“全城第一”“必火”“销量暴涨”“闭眼入”");
    expect(prompt).toContain("不要编造“卖得好”“很多熟客问”");
    expect(prompt).toContain("不要写“点的人多”“最近很多人点”");
    expect(prompt).toContain("不要把“路过可以来坐坐”作为结尾或开头");
    expect(prompt).toContain("默认以店主或店员视角写，不要伪装成顾客探店");
    expect(prompt).toContain("不要写“我路过”“老板说”“昨天路过小店”");
  });

  it("adds kids clothing guidance around parent perspective and practical scenes", async () => {
    tempDir = await mkdtemp(join(tmpdir(), "bendihua-prompt-"));
    const dataStore = createDataStore({
      filePath: join(tempDir, "api-data.json")
    });
    const textModelClient = {
      generateText: vi.fn(async () => ({
        schemaVersion: "text_generation_output.v1",
        channelId: "moments",
        industryId: "kids-clothing",
        contentTypeId: "outfit",
        content: {
          copy: "这套给孩子上学穿很省心，活动方便，洗完也不容易变形。需要看尺码可以来店里试。",
          openingOptions: [
            "早上不想搭配的时候，这套很省心",
            "给孩子上学穿，还是舒服耐洗最重要",
            "这套试过的妈妈反馈挺日常"
          ],
          imageSuggestions: ["拍孩子自然活动的穿着效果，补一张面料和裤腰细节。"]
        }
      }))
    };

    const result = await generateTextContent({
      dataStore,
      textModelClient,
      inputJson: {
        industryId: "kids-clothing",
        channelId: "moments",
        contentTypeId: "outfit",
        styleId: "natural",
        quickInput: "一套适合幼儿园上学的短袖短裤套装",
        supplements: {
          productName: "幼儿园短袖短裤套装",
          price: "89元一套",
          sellingPoints: "柔软、耐洗、孩子跑跳方便",
          campaign: "",
          targetCustomer: "3 到 6 岁孩子的家长",
          ownerNote: "像老板给熟客推荐"
        },
        imageAssetIds: [],
        source: {
          type: "content-generator"
        },
        outputFormat: "structured_json_v1",
        imageRecognitionEnabled: false
      }
    });

    expect(result.ok).toBe(true);
    const prompt = textModelClient.generateText.mock.calls[0][0].prompt;
    expect(prompt).toContain("朋友圈优先用状态画面开头");
    expect(prompt).toContain("让产品自然出现，不要在开头就喊卖点");
    expect(prompt).toContain("童装店文案要从家长视角写");
    expect(prompt).toContain("多写上学、换季、出游、过节这些真实使用场景");
    expect(prompt).toContain("不要承诺防感冒、治过敏、绝对安全");
    expect(prompt).toContain("不要编造自己孩子试穿或具体顾客反馈");
    expect(prompt).toContain("不要写店主自己试穿童装");
    expect(prompt).toContain("不要写“昨天有妈妈来店里说”“自己给娃留了一件”“我家娃”");
    expect(prompt).toContain("不要写“最近好多家长问”“刚送完娃回来”“妈妈来问”");
    expect(prompt).toContain("不要使用“100%不起球”“不褪色”“永久不变形”“最好”“最安全”“全网最低”");
    expect(prompt).toContain("不要写“扣 1”“一定要扣”“没有关注买不了”这类诱导互动");
    expect(prompt).toContain("不要写拟人化性别敏感表达，例如“她乖乖结果，一年又一年”");
  });

  it("adds Douyin graphic guidance for cover text and swipe structure", async () => {
    tempDir = await mkdtemp(join(tmpdir(), "bendihua-prompt-"));
    const dataStore = createDataStore({
      filePath: join(tempDir, "api-data.json")
    });
    const textModelClient = {
      generateText: vi.fn(async () => ({
        schemaVersion: "text_generation_output.v1",
        channelId: "douyin",
        industryId: "kids-clothing",
        contentTypeId: "seasonal",
        content: {
          titles: ["换季外套这样选", "孩子早晚出门多一件", "这件薄外套很适合现在"],
          body: "最近早晚温差明显，给孩子备一件轻薄外套会方便很多。",
          coverTexts: ["早晚多一件", "换季薄外套", "上学出游都能穿"],
          hashtags: [
            "童装店",
            "换季穿搭",
            "儿童外套",
            "上学穿搭",
            "本地童装",
            "宝妈日常",
            "孩子穿搭",
            "同城好店"
          ],
          imageSuggestions: ["封面用孩子正面穿搭效果，后面滑图展示袖口、拉链、面料和搭配。"]
        }
      }))
    };

    const result = await generateTextContent({
      dataStore,
      textModelClient,
      inputJson: {
        industryId: "kids-clothing",
        channelId: "douyin",
        contentTypeId: "seasonal",
        styleId: "seeding",
        quickInput: "换季薄外套，适合早晚温差",
        supplements: {
          productName: "儿童轻薄外套",
          price: "129元",
          sellingPoints: "轻薄、好搭、孩子活动方便",
          campaign: "",
          targetCustomer: "3 到 8 岁孩子家长",
          ownerNote: "适合抖音图文滑图"
        },
        imageAssetIds: [],
        source: {
          type: "content-generator"
        },
        outputFormat: "structured_json_v1",
        imageRecognitionEnabled: false
      }
    });

    expect(result.ok).toBe(true);
    const prompt = textModelClient.generateText.mock.calls[0][0].prompt;
    expect(prompt).toContain("抖音图文要优先考虑封面第一眼和滑图顺序");
    expect(prompt).toContain("coverTexts 要短，适合放在封面或图片角落");
    expect(prompt).toContain("封面字建议 5 到 10 个字");
    expect(prompt).toContain("用短促信任表达");
    expect(prompt).toContain("按 首图钩子 -> 细节图 -> 场景图 -> 尾图提醒 组织");
  });
});
