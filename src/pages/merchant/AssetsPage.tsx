import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "../../components/ui/PageHeader";
import { Panel } from "../../components/ui/Panel";
import {
  buildContentGeneratorPath,
  getChannelName,
  getContentTypeName,
  getGeneratedCopy,
  getGeneratedPreview,
  getIndustryName,
  getNextChannelId,
  getReusableContentTypeId,
  getSourceLabel,
  isGeneratedTextHistoryItem,
  type GeneratedTextHistoryItem
} from "../../features/content/generatedTextHistory";
import {
  buildImageStudioPosterPath,
  createPosterImageTaskFromTextGeneration,
  getPosterWorkSummary,
  isPosterWorkHistoryItem
} from "../../features/poster/posterTask";
import { apiClient } from "../../services/api";
import type { HistoryItem, HistoryItemType, PosterWorkHistoryItem } from "../../services/api/types";

const assetTabs: Array<{
  type: HistoryItemType;
  title: string;
  description: string;
  emptyText: string;
}> = [
  {
    type: "image",
    title: "图片",
    description: "上传过的产品图、门店图、二维码。",
    emptyText: "还没有保存图片。"
  },
  {
    type: "text",
    title: "文案",
    description: "生成过的朋友圈、小红书、抖音图文。",
    emptyText: "生成后点击保存，这里就能找回和复用。"
  },
  {
    type: "work",
    title: "作品",
    description: "生成过的海报、宣传图、菜单图、门店漫画图。",
    emptyText: "做好的宣传图会放在这里。"
  }
];

type AssetsViewState =
  | { status: "loading"; items: HistoryItem[] }
  | { status: "ready"; items: HistoryItem[] }
  | { status: "error"; items: HistoryItem[]; message: string };

export function AssetsPage() {
  const [viewState, setViewState] = useState<AssetsViewState>({
    status: "loading",
    items: []
  });

  useEffect(() => {
    let isMounted = true;

    async function loadHistoryItems() {
      try {
        const items = await apiClient.listHistoryItems();
        if (isMounted) {
          setViewState({
            status: "ready",
            items
          });
        }
      } catch (error) {
        if (isMounted) {
          setViewState({
            status: "error",
            items: [],
            message: error instanceof Error ? error.message : "暂时读不到素材记录。"
          });
        }
      }
    }

    void loadHistoryItems();

    return () => {
      isMounted = false;
    };
  }, []);

  const groupedItems = useMemo(
    () => ({
      image: viewState.items.filter((item) => item.type === "image"),
      text: viewState.items.filter((item) => item.type === "text"),
      work: viewState.items.filter((item) => item.type === "work")
    }),
    [viewState.items]
  );

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="我的素材"
        title="找回之前生成过的内容"
        description="图片、文案、宣传图分开放；先把常用的文案保存好，后面可以继续换平台、再生成或做成图。"
      />

      {viewState.status === "error" ? (
        <p className="status-line error">{viewState.message}</p>
      ) : null}

      <div className="three-column">
        {assetTabs.map((tab) => (
          <Panel title={tab.title} description={tab.description} key={tab.type}>
            <div className="asset-list">
              {viewState.status === "loading" ? (
                <div className="empty-box">正在读取保存过的内容。</div>
              ) : null}

              {viewState.status !== "loading" && groupedItems[tab.type].length === 0 ? (
                <div className="empty-box">{tab.emptyText}</div>
              ) : null}

              {viewState.status !== "loading"
                ? groupedItems[tab.type].map((item) =>
                    isGeneratedTextHistoryItem(item) ? (
                      <GeneratedTextAssetCard item={item} key={item.id} />
                    ) : isPosterWorkHistoryItem(item) ? (
                      <PosterWorkAssetCard item={item} key={item.id} />
                    ) : (
                      <BasicAssetCard item={item} key={item.id} />
                    )
                  )
                : null}
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}

function GeneratedTextAssetCard({ item }: { item: GeneratedTextHistoryItem }) {
  const nextChannelId = getNextChannelId(item.channelId);
  const nextContentTypeId = getReusableContentTypeId(item.industryId, item.contentTypeId);
  const posterPath = buildImageStudioPosterPath(
    createPosterImageTaskFromTextGeneration({
      inputJson: item.input_json,
      result: {
        generationId: item.generationId,
        status: item.status,
        output_json: item.output_json
      },
      historyItemId: item.id,
      createdAt: item.createdAt
    })
  );

  async function handleCopy() {
    await navigator.clipboard?.writeText(getGeneratedCopy(item.output_json));
  }

  return (
    <article className="asset-card">
      <div>
        <h3>{item.title}</h3>
        <p>{getGeneratedPreview(item.output_json)}</p>
      </div>

      <div className="asset-meta">
        <span>{getIndustryName(item.industryId)}</span>
        <span>{getChannelName(item.channelId)}</span>
        <span>{getContentTypeName(item.contentTypeId)}</span>
        <span>{getSourceLabel(item.source)}</span>
        <span>{formatDate(item.createdAt)}</span>
      </div>

      <div className="action-row">
        <Link
          className="action-link-button"
          to={buildContentGeneratorPath({
            industryId: item.industryId,
            channelId: item.channelId,
            contentTypeId: item.contentTypeId,
            source: "content-generator"
          })}
        >
          再次生成
        </Link>
        <Link
          className="action-link-button"
          to={buildContentGeneratorPath({
            industryId: item.industryId,
            channelId: nextChannelId,
            contentTypeId: nextContentTypeId,
            source: "content-generator"
          })}
        >
          {nextChannelId === "moments" ? "换成朋友圈" : "换成小红书"}
        </Link>
        <Link className="action-link-button" to={posterPath}>做成宣传图</Link>
        <button type="button" onClick={handleCopy}>复制文案</button>
      </div>
    </article>
  );
}

function PosterWorkAssetCard({ item }: { item: PosterWorkHistoryItem }) {
  return (
    <article className="asset-card">
      <div>
        <h3>{item.title}</h3>
        <p>{getPosterWorkSummary(item)}</p>
      </div>

      <div className="asset-meta">
        <span>{getIndustryName(item.industryId ?? item.poster_task.industryId)}</span>
        <span>{getChannelName(item.channelId ?? item.poster_task.channelId)}</span>
        <span>{getContentTypeName(item.contentTypeId ?? item.poster_task.contentTypeId)}</span>
        <span>{formatDate(item.createdAt)}</span>
      </div>

      <div className="action-row">
        <Link className="action-link-button" to={buildImageStudioPosterPath(item.poster_task, item.poster_draft)}>
          继续做图
        </Link>
      </div>
    </article>
  );
}

function BasicAssetCard({ item }: { item: HistoryItem }) {
  return (
    <article className="asset-card">
      <div>
        <h3>{item.title}</h3>
        <p>{formatDate(item.createdAt)}</p>
      </div>
    </article>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}
