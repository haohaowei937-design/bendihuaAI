import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "../../components/ui/PageHeader";
import { Panel } from "../../components/ui/Panel";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { SUPPORT_INDUSTRIES } from "../../domain/productScope";
import {
  buildContentGeneratorPath,
  getContentTypeName,
  getIndustryName
} from "../../features/content/generatedTextHistory";
import { apiClient } from "../../services/api";
import type { InspirationCase } from "../../services/api/types";

function getRecommendedParams(item: InspirationCase) {
  return item.recommendedParams ?? {
    channelId: item.channelId ?? "moments",
    contentTypeId: item.contentTypeId ?? "daily-pick",
    quickInput: `参考这个案例，写一条${item.title}`
  };
}

export function InspirationPage() {
  const [cases, setCases] = useState<InspirationCase[]>([]);

  useEffect(() => {
    void apiClient.listInspirationCases().then(setCases);
  }, []);

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="同行灵感"
        title="按行业和内容类型找可套用案例"
        description="这里放的是适合演示和学习的常见玩法，不是商家社区；看到合适的思路可以直接套成自己的版本。"
      />

      <Panel title="行业筛选" description="先按行业看案例，后面继续补更多本地小店可参考玩法。">
        <div className="scope-list">
          {SUPPORT_INDUSTRIES.map((industry) => (
            <button type="button" className="chip-button" key={industry.id}>{industry.name}</button>
          ))}
          <button type="button" className="chip-button">看其他行业</button>
        </div>
      </Panel>

      <div className="case-grid">
        {cases.map((item) => {
          const recommendedParams = getRecommendedParams(item);

          return (
          <article className="case-card" key={item.id}>
            <div className="case-thumb">{item.sourceStyle || item.city || "本地小店常见玩法"}</div>
            <StatusBadge tone={item.sourceType === "official" ? "blue" : "green"}>
              {item.sourceType === "official" ? "演示参考" : "老板投稿"}
            </StatusBadge>
            <h3>{item.title}</h3>
            <div className="asset-meta">
              <span>{getIndustryName(item.industryId)}</span>
              <span>{getContentTypeName(item.contentTypeId)}</span>
              <span>{item.city}</span>
            </div>
            <div className="case-notes">
              <p>学什么：{item.learningPoint || "看它怎么把日常产品讲成顾客听得懂的理由。"}</p>
              <p>怎么套用：{item.reusableDirection || "换成自己的产品、价格和活动，生成一条自己的内容。"}</p>
              {item.exampleCopy ? <p>示例文案：{item.exampleCopy}</p> : null}
              {item.coverText ? <p>封面字：{item.coverText}</p> : null}
              {item.posterSuggestion ? <p>做图建议：{item.posterSuggestion}</p> : null}
            </div>
            <div className="action-row">
              <Link
                className="action-link-button"
                to={buildContentGeneratorPath({
                  industryId: item.industryId,
                  channelId: recommendedParams.channelId,
                  contentTypeId: recommendedParams.contentTypeId,
                  source: "inspiration-copy",
                  inspirationCaseId: item.id,
                  quickInput: recommendedParams.quickInput
                })}
              >
                照着生成我的版本
              </Link>
              <button type="button">收藏</button>
            </div>
          </article>
          );
        })}
      </div>
    </div>
  );
}
