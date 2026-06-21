import { ArrowRight, ImagePlus, Wand2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Field } from "../../components/ui/Field";
import { PageHeader } from "../../components/ui/PageHeader";
import { Panel } from "../../components/ui/Panel";
import {
  CHANNELS,
  CONTENT_TYPES,
  MOMENTS_STYLES,
  SUPPORT_INDUSTRIES,
  type ChannelId,
  type IndustryId
} from "../../domain/productScope";
import {
  buildTextGenerationInputJson,
  createSupplementDefaults,
  type SupplementFields
} from "../../features/content/contentWorkflow";
import {
  buildContentGeneratorPath,
  buildPosterFields,
  createGeneratedTextHistoryItem,
  getGeneratedCopy,
  getChannelName,
  getContentTypeName,
  getIndustryName,
  getNextChannelId
} from "../../features/content/generatedTextHistory";
import {
  buildImageStudioPosterPath,
  createPosterImageTaskFromTextGeneration
} from "../../features/poster/posterTask";
import {
  normalizeContentParams,
  parseContentSearchParams
} from "../../features/content/contentParams";
import { apiClient } from "../../services/api";
import type {
  TextGenerationInputJson,
  TextGenerationOutputJson,
  TextGenerationResult
} from "../../services/api/types";

type GenerationViewState =
  | { status: "idle" }
  | { status: "loading" }
  | {
      status: "success";
      result: TextGenerationResult;
      inputJson: TextGenerationInputJson;
      copied: boolean;
      saved: boolean;
      saveMessage?: string;
    }
  | { status: "error"; message: string };

const UPLOADED_IMAGE_ASSET_IDS = ["uploaded-placeholder"];

export function ContentGeneratorPage() {
  const [searchParams] = useSearchParams();
  const initialParams = useMemo(
    () => parseContentSearchParams(searchParams),
    [searchParams]
  );
  const [industryId, setIndustryId] = useState<IndustryId>(initialParams.industryId);
  const [channelId, setChannelId] = useState<ChannelId>(initialParams.channelId);
  const [contentTypeId, setContentTypeId] = useState(initialParams.contentTypeId);
  const [styleId, setStyleId] = useState("natural");
  const [quickInput, setQuickInput] = useState(() =>
    initialParams.quickInput ?? getDefaultQuickInput(initialParams.industryId, initialParams.contentTypeId)
  );
  const [hasEditedQuickInput, setHasEditedQuickInput] = useState(Boolean(initialParams.quickInput));
  const [showSupplement, setShowSupplement] = useState(false);
  const [supplements, setSupplements] = useState<SupplementFields>(() => createSupplementDefaults());
  const [generationState, setGenerationState] = useState<GenerationViewState>({ status: "idle" });
  const sourceType = initialParams.sourceType;

  const availableContentTypes = CONTENT_TYPES.filter((contentType) =>
    contentType.industryIds.includes(industryId)
  );

  const isGenerating = generationState.status === "loading";
  const nextChannelId = getNextChannelId(channelId);
  const posterPath =
    generationState.status === "success"
      ? buildImageStudioPosterPath(
          createPosterImageTaskFromTextGeneration({
            inputJson: generationState.inputJson,
            result: generationState.result
          })
        )
      : "/images";

  useEffect(() => {
    if (searchParams.has("industry")) return;
    let isMounted = true;

    async function loadProfileDefaults() {
      try {
        const profile = await apiClient.getMerchantProfile();
        if (!isMounted || !profile?.industryId) return;

        const normalized = normalizeContentParams({
          industryId: profile.industryId,
          channelId,
          contentTypeId,
          sourceType
        });
        setIndustryId(normalized.industryId);
        setContentTypeId(normalized.contentTypeId);
        if (!hasEditedQuickInput) {
          setQuickInput(getDefaultQuickInput(normalized.industryId, normalized.contentTypeId));
        }
      } catch {
        if (isMounted) {
          setIndustryId(initialParams.industryId);
        }
      }
    }

    void loadProfileDefaults();

    return () => {
      isMounted = false;
    };
  }, [
    channelId,
    contentTypeId,
    hasEditedQuickInput,
    initialParams.industryId,
    searchParams,
    sourceType
  ]);

  async function handleGenerate() {
    setGenerationState({ status: "loading" });
    try {
      const inputJson = buildTextGenerationInputJson({
        industryId,
        channelId,
        contentTypeId,
        styleId: channelId === "moments" ? styleId : undefined,
        quickInput,
        imageAssetIds: UPLOADED_IMAGE_ASSET_IDS,
        supplements,
        sourceType,
        inspirationCaseId: initialParams.inspirationCaseId
      });
      const result = await apiClient.generateTextContent(inputJson);
      setGenerationState({
        status: "success",
        result,
        inputJson,
        copied: false,
        saved: false
      });
    } catch (error) {
      setGenerationState({
        status: "error",
        message: error instanceof Error ? error.message : "生成失败，请稍后重试。"
      });
    }
  }

  async function handleSaveToAssets() {
    if (generationState.status !== "success") return;
    try {
      await apiClient.saveHistoryItem(
        createGeneratedTextHistoryItem({
          inputJson: generationState.inputJson,
          result: generationState.result
        })
      );
      setGenerationState({
        ...generationState,
        saved: true,
        saveMessage: "已保存到素材库"
      });
    } catch {
      setGenerationState({
        ...generationState,
        saveMessage: "保存失败，请稍后再试。"
      });
    }
  }

  async function handleCopy() {
    if (generationState.status !== "success") return;
    const text = getGeneratedCopy(generationState.result.output_json);
    try {
      await navigator.clipboard?.writeText(text);
    } finally {
      setGenerationState({
        ...generationState,
        copied: true
      });
    }
  }

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="生成内容"
        title="一句话生成今天要发的图文"
        description="从今日推荐进来时，行业、渠道和内容类型会自动带入；需要更准时再展开补充信息。"
      />

      <div className="two-column wide-left">
        <Panel title="生成设置" description="默认一句话生成，需要更准时再展开补充信息。">
          <div className="form-grid">
            <Field label="行业">
              <select
                value={industryId}
                onChange={(event) => {
                  const currentDefaultQuickInput = getDefaultQuickInput(industryId, contentTypeId);
                  const nextIndustryId = event.target.value as IndustryId;
                  const normalized = normalizeContentParams({
                    industryId: nextIndustryId,
                    channelId,
                    contentTypeId,
                    sourceType
                  });
                  setIndustryId(normalized.industryId);
                  setContentTypeId(normalized.contentTypeId);
                  if (!hasEditedQuickInput || quickInput === currentDefaultQuickInput) {
                    setQuickInput(
                      getDefaultQuickInput(normalized.industryId, normalized.contentTypeId)
                    );
                    setHasEditedQuickInput(false);
                  }
                }}
              >
                {SUPPORT_INDUSTRIES.map((industry) => (
                  <option key={industry.id} value={industry.id}>{industry.name}</option>
                ))}
              </select>
            </Field>

            <Field label="发布渠道">
              <select value={channelId} onChange={(event) => setChannelId(event.target.value as ChannelId)}>
                {CHANNELS.map((channel) => (
                  <option key={channel.id} value={channel.id}>{channel.name}</option>
                ))}
              </select>
            </Field>

            <Field label="内容类型">
              <select value={contentTypeId} onChange={(event) => setContentTypeId(event.target.value)}>
                {availableContentTypes.map((contentType) => (
                  <option key={contentType.id} value={contentType.id}>{contentType.name}</option>
                ))}
              </select>
            </Field>

            {channelId === "moments" ? (
              <Field label="朋友圈风格">
                <select value={styleId} onChange={(event) => setStyleId(event.target.value)}>
                  {MOMENTS_STYLES.map((style) => (
                    <option key={style.id} value={style.id}>{style.name}</option>
                  ))}
                </select>
              </Field>
            ) : null}
          </div>

          <Field label="一句话描述" hint="普通文案先按你填写的文字来写，图片留给做图使用。">
            <textarea
              value={quickInput}
              rows={4}
              onChange={(event) => {
                setQuickInput(event.target.value);
                setHasEditedQuickInput(true);
              }}
            />
          </Field>

          <div className="upload-drop">
            <ImagePlus size={22} />
            <div>
              <strong>上传 1-5 张产品图</strong>
              <span>用于发布配图、海报或图片变好看；普通文案先不看图片。</span>
            </div>
          </div>

          <button className="secondary-button" type="button" onClick={() => setShowSupplement((value) => !value)}>
            {showSupplement ? "收起补充信息" : "补充更多信息"}
          </button>

          {showSupplement ? (
            <div className="form-grid supplements">
              {supplementFieldKeys.map((key) => (
                <Field label={supplementLabels[key]} key={key}>
                  <input
                    placeholder={supplementPlaceholders[key]}
                    value={supplements[key]}
                    onChange={(event) =>
                      setSupplements((current) => ({
                        ...current,
                        [key]: event.target.value
                      }))
                    }
                  />
                </Field>
              ))}
            </div>
          ) : null}

          <button
            className="primary-button"
            disabled={isGenerating}
            type="button"
            onClick={handleGenerate}
          >
            <Wand2 size={18} />
            {isGenerating ? "生成中" : "生成图文"}
          </button>
        </Panel>

        <Panel title="生成后的下一步" description="结果页不止复制，要引导老板继续转图、换平台和保存复用。">
          <div className="result-preview">
            <span>
              本次内容方向：{getIndustryName(industryId)} · {getChannelName(channelId)} · {getContentTypeName(contentTypeId)}
            </span>
            <GenerationStatus state={generationState} />
            <GenerationResult
              outputJson={generationState.status === "success" ? generationState.result.output_json : null}
              channelId={channelId}
            />
            <div className="action-row">
              <button
                type="button"
                disabled={generationState.status !== "success"}
                onClick={handleCopy}
              >
                {generationState.status === "success" && generationState.copied ? "已复制" : "复制文案"}
              </button>
              <Link className="action-link-button" to={posterPath}>做成宣传图</Link>
              <button
                type="button"
                disabled={generationState.status !== "success" || generationState.saved}
                onClick={handleSaveToAssets}
              >
                {generationState.status === "success" && generationState.saved ? "已保存" : "保存到素材"}
              </button>
            </div>
            {generationState.status === "success" && generationState.saveMessage ? (
              <p className={generationState.saved ? "status-line success" : "status-line error"}>
                {generationState.saveMessage}
              </p>
            ) : null}
            <div className="next-actions">
              <strong>接下来可以</strong>
              <Link to={posterPath}>
                用这条内容做宣传图
                <ArrowRight size={16} />
              </Link>
              <Link
                to={buildContentGeneratorPath({
                  industryId,
                  channelId: nextChannelId,
                  contentTypeId,
                  source: "content-generator"
                })}
              >
                {nextChannelId === "moments" ? "换成朋友圈版本" : "换成小红书版本"}
                <ArrowRight size={16} />
              </Link>
              <button type="button" disabled={isGenerating} onClick={handleGenerate}>
                再生成一版
              </button>
              {generationState.status === "error" ? (
                <button type="button" onClick={handleGenerate}>重试生成</button>
              ) : null}
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

function GenerationStatus({ state }: { state: GenerationViewState }) {
  if (state.status === "loading") {
    return <p className="status-line loading">生成中，正在帮你整理成可发布的内容。</p>;
  }

  if (state.status === "success") {
    return <p className="status-line success">生成好了，下面可以直接复制、保存或继续做图。</p>;
  }

  if (state.status === "error") {
    return <p className="status-line error">{state.message}</p>;
  }

  return <p className="status-line">还没有生成，点击左侧按钮后这里会显示结果。</p>;
}

function GenerationResult({
  outputJson,
  channelId
}: {
  outputJson: TextGenerationOutputJson | null;
  channelId: ChannelId;
}) {
  if (!outputJson) {
    return <GenerationPlaceholder channelId={channelId} />;
  }

  if (outputJson.channelId === "moments") {
    return (
      <>
        <h3>朋友圈文案</h3>
        <section className="generated-section">
          <strong>文案</strong>
          <p className="generated-copy">{outputJson.content.copy}</p>
        </section>
        <GeneratedList title="备选开头" items={outputJson.content.openingOptions} />
        <GeneratedList title="配图建议" items={outputJson.content.imageSuggestions} />
        <GeneratedList title="可做成海报的信息" items={buildPosterFields(outputJson)} />
      </>
    );
  }

  return (
    <>
      <h3>{outputJson.channelId === "rednote" ? "小红书图文" : "抖音图文"}</h3>
      <GeneratedList title="标题" items={outputJson.content.titles} />
      <section className="generated-section">
        <strong>正文</strong>
        <p className="generated-copy">{outputJson.content.body}</p>
      </section>
      <GeneratedList title="封面文字" items={outputJson.content.coverTexts} />
      <section className="generated-section">
        <strong>话题标签</strong>
        <div className="tag-list">
          {outputJson.content.hashtags.map((tag) => (
            <span key={tag}>#{tag.replace(/^#/, "")}</span>
          ))}
        </div>
      </section>
      <GeneratedList title="图片建议" items={outputJson.content.imageSuggestions} />
      <GeneratedList title="可做成海报的信息" items={buildPosterFields(outputJson)} />
    </>
  );
}

function GenerationPlaceholder({ channelId }: { channelId: ChannelId }) {
  return (
    <>
      <h3>{channelId === "moments" ? "朋友圈文案" : "小红书/抖音图文"}</h3>
      {channelId === "moments" ? (
        <ul>
          <li>朋友圈文案 1 条</li>
          <li>备选开头 3 个</li>
          <li>配图建议</li>
          <li>可做成海报的信息</li>
        </ul>
      ) : (
        <ul>
          <li>标题 3 个</li>
          <li>正文 1 条</li>
          <li>封面文字 3 个</li>
          <li>话题标签 8-12 个</li>
          <li>图片建议</li>
          <li>可做成海报的信息</li>
        </ul>
      )}
    </>
  );
}

function GeneratedList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="generated-section">
      <strong>{title}</strong>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

const supplementFieldKeys: Array<keyof SupplementFields> = [
  "productName",
  "price",
  "sellingPoints",
  "campaign",
  "targetCustomer",
  "ownerNote"
];

const supplementLabels: Record<keyof SupplementFields, string> = {
  productName: "产品/服务名称",
  price: "价格",
  sellingPoints: "主要卖点",
  campaign: "活动信息",
  targetCustomer: "适合人群",
  ownerNote: "老板想强调的话"
};

const supplementPlaceholders: Record<keyof SupplementFields, string> = {
  productName: "例如：冰拿铁",
  price: "例如：18元",
  sellingPoints: "例如：清爽、不甜腻、现做",
  campaign: "例如：第二杯半价",
  targetCustomer: "例如：下午茶、上班族",
  ownerNote: "例如：想突出今天现磨"
};

function getDefaultQuickInput(industryId: IndustryId, contentTypeId: string) {
  if (industryId === "kids-clothing") {
    if (contentTypeId === "clearance") {
      return "今天童装有几款特价清仓，想突出舒服耐穿和价格划算";
    }
    return "今天童装店有新款到店，想突出舒服耐洗和孩子穿着好看";
  }

  if (industryId === "women-clothing") {
    return "今天女装店有新款到店，想突出好搭配、显气质和适合日常穿";
  }

  return "今天推拿铁，18元，适合下午茶";
}
