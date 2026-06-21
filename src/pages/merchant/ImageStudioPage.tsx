import { Save, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Field } from "../../components/ui/Field";
import { PageHeader } from "../../components/ui/PageHeader";
import { Panel } from "../../components/ui/Panel";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { getChannelName, getContentTypeName, getIndustryName } from "../../features/content/generatedTextHistory";
import {
  createPosterWorkHistoryItem,
  POSTER_BACKGROUNDS,
  getPosterTemplateById,
  getDefaultPosterFieldVisibility,
  getRecommendedPosterTemplateId,
  parsePosterDraftFromSearchParams,
  parsePosterTaskFromSearchParams,
  POSTER_TEMPLATES
} from "../../features/poster/posterTask";
import { IMAGE_TOOL_GROUPS } from "../../domain/productScope";
import { apiClient } from "../../services/api";
import type {
  MerchantProfile,
  PosterBackgroundId,
  PosterDraft,
  PosterFieldVisibility,
  PosterImageTask,
  PosterTemplateId
} from "../../services/api/types";

const posterFieldOptions: Array<{
  key: keyof PosterFieldVisibility;
  label: string;
}> = [
  { key: "storeName", label: "店名" },
  { key: "address", label: "地址" },
  { key: "phone", label: "电话" },
  { key: "wechatQr", label: "微信/二维码占位" },
  { key: "productName", label: "产品名" },
  { key: "price", label: "价格" },
  { key: "campaign", label: "活动信息" }
];

const storeFields = ["店名", "地址", "电话", "微信二维码", "营业时间", "附近地标"];

type SaveState =
  | { status: "idle" }
  | { status: "saving" }
  | { status: "saved"; message: string }
  | { status: "error"; message: string };

export function ImageStudioPage() {
  const [searchParams] = useSearchParams();
  const posterTaskParam = searchParams.get("posterTask");
  const posterDraftParam = searchParams.get("posterDraft");
  const posterTask = useMemo(() => {
    const params = new URLSearchParams();
    if (posterTaskParam) {
      params.set("posterTask", posterTaskParam);
    }
    return parsePosterTaskFromSearchParams(params);
  }, [posterTaskParam]);
  const posterDraft = useMemo(() => {
    const params = new URLSearchParams();
    if (posterDraftParam) {
      params.set("posterDraft", posterDraftParam);
    }
    return parsePosterDraftFromSearchParams(params);
  }, [posterDraftParam]);

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="图片变好看"
        title={posterTask ? "把这条文案做成宣传图" : "一个入口，两类图片能力"}
        description={
          posterTask
            ? "文案里的标题、正文、产品和价格已经带过来了；先用模板生成草稿，之后可以继续精修。"
            : "快速做图和照片精修都放在这里。先用模板跑通日常做图，再慢慢补更好看的图片能力。"
        }
      />

      {posterTask ? (
        <PosterTaskWorkspace
          initialDraft={posterDraft}
          key={`${posterTask.source.generationId}-${posterDraft?.templateId ?? "new"}`}
          posterTask={posterTask}
        />
      ) : null}

      <div className="image-groups">
        {IMAGE_TOOL_GROUPS.map((group) => (
          <Panel key={group.id} title={group.name} description={group.description}>
            <div className="tool-grid">
              {group.tools.map((tool) => (
                <article className="tool-card" key={tool.id}>
                  <StatusBadge tone={tool.modelMode === "template" ? "blue" : "amber"}>
                    {tool.modelMode === "template" ? "模板排版" : "后续精修"}
                  </StatusBadge>
                  <h3>{tool.name}</h3>
                  <p>{tool.description}</p>
                  <button type="button">进入</button>
                </article>
              ))}
            </div>
          </Panel>
        ))}
      </div>

      {!posterTask ? (
        <Panel title="展示信息选择" description="海报、宣传图、菜单图不强制塞满门店信息，由老板选择展示哪些内容。">
          <div className="check-grid">
            {storeFields.map((field, index) => (
              <label key={field}>
                <input type="checkbox" defaultChecked={index < 2} />
                <span>{field}</span>
              </label>
            ))}
          </div>
          <div className="inline-note">
          <SlidersHorizontal size={18} />
            默认样式以后也可以在常用样式里调整，先把日常做图流程跑顺。
          </div>
        </Panel>
      ) : null}
    </div>
  );
}

function PosterTaskWorkspace({
  initialDraft,
  posterTask
}: {
  initialDraft: PosterDraft | null;
  posterTask: PosterImageTask;
}) {
  const [profile, setProfile] = useState<MerchantProfile | null>(() =>
    initialDraft
      ? {
          storeName: initialDraft.store.storeName,
          industryId: posterTask.industryId,
          address: initialDraft.store.address,
          phone: initialDraft.store.phone,
          wechatId: initialDraft.store.wechatId,
          qrCodeAssetId: initialDraft.store.qrCodeAssetId
        }
      : null
  );
  const [fieldVisibility, setFieldVisibility] = useState<PosterFieldVisibility>(() =>
    initialDraft?.fieldVisibility ?? getDefaultPosterFieldVisibility(posterTask)
  );
  const [templateId, setTemplateId] = useState<PosterTemplateId>(() =>
    initialDraft?.templateId ?? getRecommendedPosterTemplateId(posterTask)
  );
  const [backgroundId, setBackgroundId] = useState<PosterBackgroundId>(() =>
    initialDraft?.backgroundId ?? "warm-shop-v1"
  );
  const [editableText, setEditableText] = useState<PosterDraft["previewText"]>(() =>
    initialDraft?.previewText ?? {
      headline: posterTask.text.coverText,
      subhead: posterTask.text.title,
      body: posterTask.text.body
    }
  );
  const [editableCommerce, setEditableCommerce] = useState<
    NonNullable<PosterDraft["commerceText"]>
  >(() =>
    initialDraft?.commerceText ?? {
      productName: posterTask.commerce.productName,
      price: posterTask.commerce.price,
      campaign: posterTask.commerce.campaign
    }
  );
  const headlineInputRef = useRef<HTMLInputElement>(null);
  const subheadInputRef = useRef<HTMLInputElement>(null);
  const bodyInputRef = useRef<HTMLTextAreaElement>(null);
  const priceInputRef = useRef<HTMLInputElement>(null);
  const campaignInputRef = useRef<HTMLInputElement>(null);
  const [saveState, setSaveState] = useState<SaveState>({ status: "idle" });

  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      try {
        const nextProfile = await apiClient.getMerchantProfile();
        if (isMounted) {
          setProfile(nextProfile);
        }
      } catch {
        if (isMounted) {
          setProfile(null);
        }
      }
    }

    void loadProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleSavePosterDraft() {
    setSaveState({ status: "saving" });
    try {
      await apiClient.saveHistoryItem(
        createPosterWorkHistoryItem({
          task: posterTask,
          profile,
          templateId,
          backgroundId,
          editableText,
          editableCommerce,
          fieldVisibility
        })
      );
      setSaveState({
        status: "saved",
        message: "已保存到素材库，之后可以回来继续复用。"
      });
    } catch {
      setSaveState({
        status: "error",
        message: "保存失败，请稍后再试。"
      });
    }
  }

  return (
    <div className="poster-workspace">
      <Panel title="宣传图草稿" description="先自动排一版，老板只需要决定哪些门店信息露出。">
        <PosterDraftPreview
          fieldVisibility={fieldVisibility}
          backgroundId={backgroundId}
          editableCommerce={editableCommerce}
          editableText={editableText}
          posterTask={posterTask}
          profile={profile}
          templateId={templateId}
          onEditBody={() => focusEditor(bodyInputRef)}
          onEditCampaign={() => focusEditor(campaignInputRef)}
          onEditHeadline={() => focusEditor(headlineInputRef)}
          onEditPrice={() => focusEditor(priceInputRef)}
          onEditSubhead={() => focusEditor(subheadInputRef)}
        />
      </Panel>

      <Panel title="展示内容" description="不想放电话或地址时，取消勾选就行。">
        <TemplatePicker selectedTemplateId={templateId} onChange={setTemplateId} />
        <BackgroundPicker selectedBackgroundId={backgroundId} onChange={setBackgroundId} />

        <div className="poster-edit-grid">
          <Field label="海报标题">
            <input
              ref={headlineInputRef}
              value={editableText.headline}
              onChange={(event) =>
                setEditableText((current) => ({
                  ...current,
                  headline: event.target.value
                }))
              }
            />
          </Field>
          <Field label="副标题">
            <input
              ref={subheadInputRef}
              value={editableText.subhead}
              onChange={(event) =>
                setEditableText((current) => ({
                  ...current,
                  subhead: event.target.value
                }))
              }
            />
          </Field>
          <Field label="正文">
            <textarea
              ref={bodyInputRef}
              rows={3}
              value={editableText.body}
              onChange={(event) =>
                setEditableText((current) => ({
                  ...current,
                  body: event.target.value
                }))
              }
            />
          </Field>
          <Field label="图上产品名">
            <input
              value={editableCommerce.productName}
              onChange={(event) =>
                setEditableCommerce((current) => ({
                  ...current,
                  productName: event.target.value
                }))
              }
            />
          </Field>
          <Field label="图上价格">
            <input
              ref={priceInputRef}
              value={editableCommerce.price}
              onChange={(event) =>
                setEditableCommerce((current) => ({
                  ...current,
                  price: event.target.value
                }))
              }
            />
          </Field>
          <Field label="图上活动信息">
            <input
              ref={campaignInputRef}
              value={editableCommerce.campaign}
              onChange={(event) =>
                setEditableCommerce((current) => ({
                  ...current,
                  campaign: event.target.value
                }))
              }
            />
          </Field>
        </div>

        <div className="check-grid">
          {posterFieldOptions.map((field) => (
            <label key={field.key}>
              <input
                checked={fieldVisibility[field.key]}
                type="checkbox"
                onChange={(event) =>
                  setFieldVisibility((current) => ({
                    ...current,
                    [field.key]: event.target.checked
                  }))
                }
              />
              <span>{field.label}</span>
            </label>
          ))}
        </div>

        <div className="poster-save-row">
          <button
            className="primary-button"
            disabled={saveState.status === "saving"}
            type="button"
            onClick={handleSavePosterDraft}
          >
            <Save size={18} />
            {saveState.status === "saving" ? "保存中" : "保存草稿到素材库"}
          </button>
          <Link className="action-link-button" to="/assets">去素材库看看</Link>
        </div>

        {saveState.status === "saved" || saveState.status === "error" ? (
          <p className={saveState.status === "saved" ? "status-line success" : "status-line error"}>
            {saveState.message}
          </p>
        ) : null}

        <div className="inline-note">
          <SlidersHorizontal size={18} />
          这份草稿会保存文案、展示内容和参考图，之后可以回来继续做。
        </div>
      </Panel>
    </div>
  );
}

function TemplatePicker({
  selectedTemplateId,
  onChange
}: {
  selectedTemplateId: PosterTemplateId;
  onChange: (templateId: PosterTemplateId) => void;
}) {
  return (
    <div className="template-picker">
      <strong>选择模板</strong>
      <div className="template-options" role="radiogroup" aria-label="选择宣传图模板">
        {POSTER_TEMPLATES.map((template) => (
          <label
            className={`template-option ${selectedTemplateId === template.id ? "selected" : ""}`}
            key={template.id}
          >
            <input
              checked={selectedTemplateId === template.id}
              name="poster-template"
              type="radio"
              onChange={() => onChange(template.id)}
            />
            <span>
              <strong>{template.name}</strong>
              <small>{template.description}</small>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

function BackgroundPicker({
  selectedBackgroundId,
  onChange
}: {
  selectedBackgroundId: PosterBackgroundId;
  onChange: (backgroundId: PosterBackgroundId) => void;
}) {
  return (
    <div className="template-picker">
      <strong>选择背景板</strong>
      <div className="template-options" role="radiogroup" aria-label="选择背景板">
        {POSTER_BACKGROUNDS.map((background) => (
          <label
            className={`template-option ${selectedBackgroundId === background.id ? "selected" : ""}`}
            key={background.id}
          >
            <input
              checked={selectedBackgroundId === background.id}
              name="poster-background"
              type="radio"
              onChange={() => onChange(background.id)}
            />
            <span>
              <strong>{background.name}</strong>
              <small>{background.description}</small>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

function PosterDraftPreview({
  posterTask,
  profile,
  fieldVisibility,
  templateId,
  backgroundId,
  editableText,
  editableCommerce,
  onEditHeadline,
  onEditSubhead,
  onEditBody,
  onEditPrice,
  onEditCampaign
}: {
  posterTask: PosterImageTask;
  profile: MerchantProfile | null;
  fieldVisibility: PosterFieldVisibility;
  templateId: PosterTemplateId;
  backgroundId: PosterBackgroundId;
  editableText: PosterDraft["previewText"];
  editableCommerce: NonNullable<PosterDraft["commerceText"]>;
  onEditHeadline: () => void;
  onEditSubhead: () => void;
  onEditBody: () => void;
  onEditPrice: () => void;
  onEditCampaign: () => void;
}) {
  const storeName = profile?.storeName || "未命名小店";
  const address = profile?.address || "门店地址";
  const phone = profile?.phone || "联系电话";
  const template = getPosterTemplateById(templateId);

  return (
    <div className="poster-preview-wrap">
      <div className={`poster-preview poster-template-${templateId} poster-bg-${backgroundId}`}>
        <div className="poster-kicker">
          {getIndustryName(posterTask.industryId)} · {getChannelName(posterTask.channelId)}
        </div>
        {fieldVisibility.storeName ? <strong className="poster-store">{storeName}</strong> : null}
        <span className="poster-template-label">{template.name}</span>
        <h2 onDoubleClick={onEditHeadline}>{editableText.headline}</h2>
        <h3 onDoubleClick={onEditSubhead}>{editableText.subhead}</h3>
        <p onDoubleClick={onEditBody}>{editableText.body}</p>

        {templateId === "menu-package-v1" ? (
          <div className="poster-menu-list">
            {fieldVisibility.productName ? (
              <div>
                <span>主推</span>
                <strong>{editableCommerce.productName}</strong>
              </div>
            ) : null}
            {fieldVisibility.price ? (
              <div>
                <span>价格</span>
                <strong onDoubleClick={onEditPrice}>{editableCommerce.price}</strong>
              </div>
            ) : null}
            {fieldVisibility.campaign ? (
              <div>
                <span>活动</span>
                <strong onDoubleClick={onEditCampaign}>{editableCommerce.campaign}</strong>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="poster-commerce">
            {fieldVisibility.productName ? <span>{editableCommerce.productName}</span> : null}
            {fieldVisibility.price ? (
              <strong onDoubleClick={onEditPrice}>{editableCommerce.price}</strong>
            ) : null}
            {fieldVisibility.campaign ? (
              <em onDoubleClick={onEditCampaign}>{editableCommerce.campaign}</em>
            ) : null}
          </div>
        )}

        <div className="poster-footer">
          {fieldVisibility.address ? <span>{address}</span> : null}
          {fieldVisibility.phone ? <span>{phone}</span> : null}
          {fieldVisibility.wechatQr ? <span className="poster-qr">微信/二维码</span> : null}
        </div>
      </div>

      <div className="poster-source-box">
        <span>{getContentTypeName(posterTask.contentTypeId)}</span>
        <span>来源：文案生成</span>
        <span>模板：{template.name}</span>
      </div>
    </div>
  );
}

function focusEditor(ref: RefObject<HTMLInputElement | HTMLTextAreaElement | null>) {
  ref.current?.focus();
  ref.current?.select();
}
