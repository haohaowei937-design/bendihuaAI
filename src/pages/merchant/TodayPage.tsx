import { ArrowRight, BookMarked } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "../../components/ui/PageHeader";
import { Panel } from "../../components/ui/Panel";
import { StatusBadge } from "../../components/ui/StatusBadge";
import {
  CONTENT_TYPES,
  SUPPORT_INDUSTRIES,
  listContentTypesForIndustry,
  type IndustryId
} from "../../domain/productScope";
import { buildContentGeneratorPath } from "../../features/content/generatedTextHistory";
import {
  buildContentLink,
  getDailyRecommendations
} from "../../features/today/dailyRecommendation";
import { apiClient } from "../../services/api";

const defaultIndustry = "coffee" as const;

export function TodayPage() {
  const [industryId, setIndustryId] = useState<IndustryId>(defaultIndustry);
  const contentTypes = listContentTypesForIndustry(industryId);
  const [primaryRecommendation, secondaryRecommendation] = getDailyRecommendations({
    industryId,
    date: new Date()
  });

  useEffect(() => {
    let isMounted = true;

    async function loadProfileIndustry() {
      try {
        const profile = await apiClient.getMerchantProfile();
        if (isMounted && profile?.industryId) {
          setIndustryId(profile.industryId);
        }
      } catch {
        if (isMounted) {
          setIndustryId(defaultIndustry);
        }
      }
    }

    void loadProfileIndustry();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="今天发什么"
        title="先给老板一个今天能发的答案"
        description="默认按店铺行业推荐内容，不让老板从一堆选项开始。想换思路时，再看其他类型和同行案例。"
      />

      <section className="today-hero">
        <div>
          <StatusBadge tone="green">今日推荐</StatusBadge>
          <h2>{primaryRecommendation.title}</h2>
          <p>{primaryRecommendation.reason}</p>
        </div>
        <div className="today-actions">
          <Link className="primary-link" to={buildContentLink(primaryRecommendation)}>
            一键生成
            <ArrowRight size={17} />
          </Link>
          {secondaryRecommendation ? (
            <Link className="secondary-link" to={buildContentLink(secondaryRecommendation)}>
              换一个推荐
            </Link>
          ) : null}
        </div>
      </section>

      <Panel title="今日推荐类型" description="之后会结合天气、节日、本地热点和行业日历继续补推荐。">
        <div className="recommend-grid">
          {contentTypes.map((contentType) => (
            <Link
              className="mini-card"
              to={buildContentGeneratorPath({
                industryId,
                channelId: "moments",
                contentTypeId: contentType.id,
                source: "today"
              })}
              key={contentType.id}
            >
              <span>{contentType.name}</span>
              <small>生成我的版本</small>
              <ArrowRight size={16} />
            </Link>
          ))}
        </div>
      </Panel>

      <Panel title="同行都在怎么发" description="精选案例 + 老板投稿。这里只看做法，不展示联系方式。">
        <div className="case-grid">
          {SUPPORT_INDUSTRIES.map((industry) => (
            <article className="case-card" key={industry.id}>
              <div className="case-thumb">
                <BookMarked size={22} />
              </div>
              <StatusBadge tone="neutral">{industry.name}</StatusBadge>
              <h3>{industry.name}优秀图文案例</h3>
              <p>精选外地门店的宣传图片、文案和拆解说明，方便照着生成自己的版本。</p>
              <Link to="/inspiration">查看案例</Link>
            </article>
          ))}
        </div>
      </Panel>

      <Panel title="更多内容方向" description="内容类型先按行业整理，后面可以加入本地话题和跨行业案例。">
        <div className="table-like">
          {CONTENT_TYPES.slice(0, 6).map((item) => (
            <div key={item.id}>
              <strong>{item.name}</strong>
              <span>{item.industryIds.length} 个行业可用</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
